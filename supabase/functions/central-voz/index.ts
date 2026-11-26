import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@4';
import { authenticate, HttpError } from '../_shared/central-ai/auth.ts';
import { checkAccessBlock, gatewayFailure } from '../_shared/central-ai/gateway-errors.ts';
import { transcribe } from '../_shared/central-ai/transcribe.ts';
import { requestSpeech } from '../_shared/central-ai/speech-request.ts';
import { chunkText } from '../_shared/central-ai/chunk-text.ts';
import { getLovableAiGatewayResponseHeaders } from '../_shared/central-ai/run-id.ts';
const Speech=z.object({factoryId:z.string().regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i),messageId:z.string().max(200),chunk:z.number().int().nonnegative()});
const maxUpload=25*1024*1024;
async function boundedBody(request:Request,max:number) {
 const declared=Number(request.headers.get('content-length'));if(declared>max)throw new HttpError(413,'O áudio é grande demais. Grave um comando mais curto.');
 const reader=request.body?.getReader();if(!reader)throw new HttpError(400,'Nenhum áudio enviado.');const chunks:Uint8Array[]=[];let size=0;
 for(;;){const {value,done}=await reader.read();if(done)break;size+=value.length;if(size>max){await reader.cancel();throw new HttpError(413,'O áudio é grande demais. Grave um comando mais curto.');}chunks.push(value);}
 const buffer=new Uint8Array(size);let offset=0;for(const chunk of chunks){buffer.set(chunk,offset);offset+=chunk.length;}return buffer;
}
Deno.serve(async(request)=>{
 if(request.method==='OPTIONS')return new Response(null,{headers:corsHeaders});
 try{
  if(request.method!=='POST')throw new HttpError(405,'Método não permitido.');
  const multipart=request.headers.get('content-type')?.startsWith('multipart/form-data');const url=new URL(request.url);
  const body=multipart?null:Speech.parse(await request.json());const factoryId=multipart?z.string().regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i).parse(url.searchParams.get('factoryId')):body?.factoryId;
  if(!factoryId)throw new HttpError(400,'Fábrica não informada.');const {db,user,factory}=await authenticate(request,factoryId);await checkAccessBlock(db,factory);const apiKey=Deno.env.get('LOVABLE_API_KEY');if(!apiKey)throw new HttpError(401,'A conexão de voz não foi configurada.');
  let upstream:Response;
  if(multipart){const bytes=await boundedBody(request,maxUpload);const form=await new Response(bytes,{headers:{'Content-Type':request.headers.get('content-type')??''}}).formData();const file=form.get('file');if(!(file instanceof File)||file.size<2048)throw new HttpError(400,'Áudio vazio. Grave novamente.');upstream=await transcribe({baseURL:'https://ai.gateway.lovable.dev',apiKey,model:'openai/gpt-transcribe',maxFileBytes:24*1024*1024,audioOnly:true},file,{signal:request.signal});}
  else {if(!body)throw new HttpError(400,'Resposta não informada.');const {data,error}=await db.from('ai_conversations').select('messages').eq('user_id',user.id).eq('factory_id',factory).single();if(error)throw new HttpError(500,'Não foi possível ler a resposta para áudio.');const messages=Array.isArray(data?.messages)?data.messages as {id:string;role:string;parts:{type:string;text?:string}[]}[]:[];const message=messages.find(m=>m.id===body.messageId&&m.role==='assistant');if(!message)throw new HttpError(404,'Resposta não encontrada no seu histórico.');const text=message.parts.filter(p=>p.type==='text').map(p=>p.text??'').join('\n');const chunks=chunkText(text);const chunk=chunks[body.chunk];if(!chunk)throw new HttpError(400,'Trecho de áudio inválido.');upstream=await requestSpeech({baseURL:'https://ai.gateway.lovable.dev',apiKey,model:'elevenlabs/eleven_v3',format:'elevenlabs',voice:'gOupLcAkjEnguROwi4oS'},chunk,false,request.signal);}
  if(!upstream.ok){const message=await gatewayFailure(upstream,db,factory);return new Response(JSON.stringify({error:message}),{status:upstream.status,headers:{...corsHeaders,'Content-Type':'application/json'}});}
  return new Response(upstream.body,{status:upstream.status,headers:getLovableAiGatewayResponseHeaders(upstream.headers,{...corsHeaders,'Content-Type':upstream.headers.get('Content-Type')??(multipart?'text/event-stream':'audio/mpeg'),'Cache-Control':'no-store'})});
 }catch(error){const status=error instanceof HttpError?error.status:error instanceof z.ZodError?400:error instanceof DOMException&&error.name==='AbortError'?499:500;return new Response(JSON.stringify({error:error instanceof z.ZodError?'Pedido de voz inválido.':error instanceof Error?error.message:'Não foi possível usar a voz.'}),{status,headers:{...corsHeaders,'Content-Type':'application/json'}});}
});
