import type { SupabaseClient } from 'npm:@supabase/supabase-js@2';
import { HttpError } from './auth.ts';
export async function checkAccessBlock(db:SupabaseClient,factory:string) {
 const {data,error}=await db.from('ai_access_blocks').select('message,status_code').eq('factory_id',factory).is('deleted_at',null);
 if(error)throw new HttpError(500,'Não foi possível verificar a disponibilidade da IA.');
 if(data?.length)throw new HttpError(data[0].status_code,data[0].message);
}
export async function gatewayFailure(response:Response,db:SupabaseClient,factory:string):Promise<string> {
 let body:Record<string,unknown>={};try{body=await response.clone().json();}catch{ /* non-JSON failure */ }
 const error=typeof body.error==='object'&&body.error!==null?body.error as Record<string,unknown>:{};
 const message=String(body.message??error.message??(typeof body.error==='string'?body.error:`Serviço de IA indisponível (${response.status}).`));
 if(response.status===402||response.status===403){const kind=response.status===402||['credit_limit_reached','ai_disabled','model_vendor_not_enabled','model_requires_retention_consent','provider_not_available_in_region'].includes(String(body.type??error.type))?'workspace_pause':'provider_denial';
 const {error:saveError}=await db.from('ai_access_blocks').upsert({factory_id:factory,kind,message,status_code:response.status,deleted_at:null,updated_at:new Date().toISOString()},{onConflict:'factory_id,kind'});if(saveError)throw new HttpError(500,'A IA foi bloqueada, mas não foi possível guardar o bloqueio com segurança.');}
 return message;
}
export async function gatewayFetch(input:RequestInfo|URL,init:RequestInit|undefined,next:typeof fetch,db:SupabaseClient,factory:string) {
 for(let attempt=0;;attempt++){const response=await next(input,init);if((response.status===429||response.status>=500)&&attempt<2){const raw=response.headers.get('Retry-After');const seconds=raw?Number(raw):NaN;const delay=Number.isFinite(seconds)?Math.max(0,seconds*1000):1000*2**attempt+Math.random()*500;await response.body?.cancel();await new Promise<void>((resolve,reject)=>{const timer=setTimeout(resolve,delay);init?.signal?.addEventListener('abort',()=>{clearTimeout(timer);reject(new DOMException('Interrompido','AbortError'));},{once:true});});continue;}return response;}
}
