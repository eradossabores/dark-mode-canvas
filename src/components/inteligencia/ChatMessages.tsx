import type { ComponentProps } from 'react';
import { Link } from 'react-router-dom';
import { isToolUIPart, type UIMessage } from 'ai';
import { Volume2, Copy, ArrowUpRight } from 'lucide-react';
import { Message, MessageContent, MessageResponse, MessageActions, MessageAction } from '@/components/ai-elements/message';
import { Tool, ToolHeader, ToolContent, ToolInput, ToolOutput } from '@/components/ai-elements/tool';
import { Reasoning, ReasoningTrigger, ReasoningContent } from '@/components/ai-elements/reasoning';
import { Button } from '@/components/ui/button';
import { ReportSchema, safeCentralPath } from '@/lib/inteligencia/api';
import { ReportView } from './ReportView';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
export interface ChatMessagesProps extends ComponentProps<'div'> {messages:UIMessage[];busy:boolean;onSpeak:(id:string,text:string)=>void}
export function ChatMessages({messages,busy,onSpeak,className,...props}:ChatMessagesProps){
 return <div className={cn('space-y-8',className)} {...props}>{messages.map((message)=>{
  const text=message.parts.filter(p=>p.type==='text').map(p=>p.text).join('\n');
  return <Message key={message.id} from={message.role} className="max-w-full"><MessageContent className="w-full group-[.is-user]:w-fit group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground">
   {message.parts.map((part,i)=>{
    if(part.type==='text')return <MessageResponse key={`${message.id}-text-${i}`} isAnimating={busy&&message.role==='assistant'} components={{img:()=>null,a:({href,children})=>href&&safeCentralPath(href)?<Link className="underline" to={href}>{children}</Link>:<span>{children}</span>}}>{part.text}</MessageResponse>;
    if(part.type==='reasoning')return <Reasoning key={`${message.id}-reasoning-${i}`} defaultOpen={false} isStreaming={part.state==='streaming'}><ReasoningTrigger getThinkingMessage={(streaming)=>streaming?'Analisando os dados':'Análise da consulta'}/><ReasoningContent>{part.text}</ReasoningContent></Reasoning>;
    if(isToolUIPart(part)){const parsed=ReportSchema.safeParse(part.state==='output-available'?part.output:null);return <div key={part.toolCallId} className="min-w-0"><Tool defaultOpen={false}><ToolHeader {...(part.type==='dynamic-tool'?{type:part.type,toolName:part.toolName,state:part.state}:{type:part.type,state:part.state})} title={part.type==='tool-consultar_relatorio'?'Consulta aos relatórios':part.type==='tool-abrir_modulo'?'Abrir módulo':'Fontes da consulta'}/><ToolContent><ToolInput input={part.input}/><ToolOutput errorText={part.errorText} output={parsed.success?`${parsed.data.rows.length} registros consultados; dados e exportações abaixo.`:part.output}/></ToolContent></Tool>{parsed.success&&<ReportView report={parsed.data}/>} {!parsed.success&&part.state==='output-available'&&<OutputLinks output={part.output}/>}</div>;}
    return null;
   })}
  </MessageContent>{message.role==='assistant'&&Boolean(text)&&<MessageActions><MessageAction tooltip="Copiar resposta" label="Copiar resposta" onClick={()=>void navigator.clipboard.writeText(text).then(()=>toast.success('Resposta copiada.')).catch(()=>toast.error('Não foi possível copiar.'))}><Copy /></MessageAction><MessageAction tooltip="Ouvir resposta" label="Ouvir resposta" disabled={busy} onClick={()=>onSpeak(message.id,text)}><Volume2 /></MessageAction></MessageActions>}</Message>;
 })}</div>;
}
function OutputLinks({output}:{output:unknown}){if(typeof output!=='object'||output===null||!('links' in output)||!Array.isArray(output.links))return null;return <div className="flex flex-wrap gap-2">{output.links.filter((l):l is {label:string;path:string}=>typeof l==='object'&&l!==null&&typeof l.label==='string'&&typeof l.path==='string'&&safeCentralPath(l.path)).map(l=><Button key={l.path} variant="outline" size="sm" asChild><Link to={l.path}>{l.label}<ArrowUpRight /></Link></Button>)}</div>;}
