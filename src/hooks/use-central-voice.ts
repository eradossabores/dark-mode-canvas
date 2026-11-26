import { useEffect, useRef, useState } from 'react';
import { createParser } from 'eventsource-parser';
import { recordWav } from '@/lib/inteligencia/record-wav';
import { chunkText } from '@/lib/inteligencia/chunk-text';
import { authHeaders, centralUrl, requireOk } from '@/lib/inteligencia/api';
import { toast } from 'sonner';
export function useCentralVoice(factoryId:string,onTranscript:(text:string)=>void) {
 const [state,setState]=useState<'idle'|'recording'|'transcribing'|'speaking'|'loading-audio'>('idle');
 const recorder=useRef<Awaited<ReturnType<typeof recordWav>>|null>(null);const audio=useRef<HTMLAudioElement|null>(null);const abort=useRef<AbortController|null>(null);const audioCache=useRef(new Map<string,Blob>());
 const cancel=()=>{abort.current?.abort();audio.current?.pause();audio.current?.dispatchEvent(new Event('ended'));setState('idle');};
 useEffect(()=>()=>{abort.current?.abort();audio.current?.pause();if(recorder.current)void recorder.current.stop().catch(()=>{});},[]);
 async function microphone(){
  try{
   if(state==='recording'&&recorder.current){setState('transcribing');const file=await recorder.current.stop();recorder.current=null;abort.current=new AbortController();const form=new FormData();form.append('file',file);const response=await fetch(`${centralUrl('central-voz')}?factoryId=${encodeURIComponent(factoryId)}`,{method:'POST',headers:await authHeaders(),body:form,signal:abort.current.signal});await requireOk(response);const reader=response.body?.getReader();if(!reader)throw new Error('A transcrição não retornou áudio processado.');const decoder=new TextDecoder();let text='';let done=false;let streamError='';
    const parser=createParser({onEvent(event){if(event.data==='[DONE]')return;const data=JSON.parse(event.data);if(data.type==='transcript.text.delta')text+=data.delta??'';if(data.type==='transcript.text.done'){text=data.text??text;done=true;}if(data.type==='error')streamError=data.message??data.error?.message??'Falha de transcrição.';}});
    for(;;){const chunk=await reader.read();if(chunk.done)break;parser.feed(decoder.decode(chunk.value,{stream:true}));}parser.feed(decoder.decode());if(streamError)throw new Error(streamError);if(!done||!text.trim())throw new Error('Não foi possível reconhecer o comando completo. Grave novamente.');onTranscript(text.trim());setState('idle');
   }else if(state==='idle'){setState('recording');recorder.current=await recordWav();}
  }catch(error){setState('idle');if(!(error instanceof DOMException&&error.name==='AbortError'))toast.error(error instanceof Error?error.message:'Permita o microfone para gravar seu comando.');}
 }
 async function speak(messageId:string,text:string){
  cancel();const controller=new AbortController();abort.current=controller;
  try{const chunks=chunkText(text);for(let i=0;i<chunks.length;i++){if(controller.signal.aborted)break;setState('loading-audio');const cacheKey=`${factoryId}:${messageId}:${i}`;let blob=audioCache.current.get(cacheKey);
    if(!blob){const response=await fetch(centralUrl('central-voz'),{method:'POST',headers:{...await authHeaders(),'Content-Type':'application/json'},body:JSON.stringify({factoryId,messageId,chunk:i}),signal:controller.signal});await requireOk(response);blob=await response.blob();audioCache.current.set(cacheKey,blob);}
    if(controller.signal.aborted)break;const url=URL.createObjectURL(blob);const player=new Audio(url);audio.current=player;setState('speaking');try{await new Promise<void>((resolve,reject)=>{player.onended=()=>resolve();player.onerror=()=>reject(new Error('Não foi possível reproduzir o áudio.'));controller.signal.addEventListener('abort',()=>{player.pause();resolve();},{once:true});void player.play().catch(reject);});}finally{URL.revokeObjectURL(url);}
   }setState('idle');
  }catch(error){setState('idle');if(!controller.signal.aborted)toast.error(error instanceof Error?error.message:'Falha ao ouvir a resposta.');}
 }
 return {state,microphone,speak,cancel};
}
