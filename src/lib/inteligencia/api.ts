import { supabase } from '@/integrations/supabase/client';
import { z } from 'zod';
import type { UIMessage } from 'ai';
export const ReportSchema=z.object({title:z.string(),period:z.object({start:z.string(),end:z.string()}),source:z.array(z.string()),criteria:z.string(),queriedAt:z.string(),columns:z.array(z.string()),rows:z.array(z.array(z.union([z.string(),z.number(),z.null()]))),kpis:z.array(z.object({label:z.string(),value:z.string()})),chart:z.array(z.object({label:z.string(),value:z.number()})).optional(),links:z.array(z.object({label:z.string(),path:z.string()})).optional(),notes:z.array(z.string()).optional()});
export type AiReport = z.infer<typeof ReportSchema>;
export interface ConversationRecord {id:string;messages:UIMessage[];revision:number}
export class CentralError extends Error {constructor(public status:number,message:string){super(message);}}
export const centralUrl=(name='central-inteligencia')=>`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/${name}`;
export async function authHeaders():Promise<Record<string,string>> {
 const {data,error}=await supabase.auth.getSession();if(error||!data.session)throw new CentralError(401,'Entre novamente para consultar a central.');
 return {Authorization:`Bearer ${data.session.access_token}`,apikey:import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY};
}
export async function requireOk(response:Response):Promise<Response>{if(!response.ok){let message='Não foi possível concluir a consulta.';try{const body=await response.json();message=body.error??body.message??message;}catch{/* Invalid response */}throw new CentralError(response.status,message);}return response;}
export async function conversationAction(factoryId:string,action:'history'|'reset'|'resume',revision?:number):Promise<ConversationRecord>{
 const response=await fetch(centralUrl(),{method:'POST',headers:{...await authHeaders(),'Content-Type':'application/json'},body:JSON.stringify({factoryId,action,revision})});await requireOk(response);return await response.json() as ConversationRecord;
}
const allowedPaths=['/painel/vendas','/painel/faturamento','/painel/relatorios','/painel/clientes','/painel/estoque','/painel/a-receber','/painel/contas-a-pagar','/painel/compras','/painel/producao','/painel/pedidos-producao','/painel/bebidas','/painel/prospeccao','/painel/vendedores','/painel/funcionarios'];
export function safeCentralPath(path:string):boolean {const pathname=path.split('?')[0];return allowedPaths.includes(pathname)||/^\/painel\/clientes\/[0-9a-f-]{36}$/i.test(pathname);}
