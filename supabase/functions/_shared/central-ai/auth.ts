import { createClient } from 'npm:@supabase/supabase-js@2';
import { isManager } from './analysis.ts';
export class HttpError extends Error { constructor(public status: number, message: string) {super(message);} }
export async function authenticate(request: Request, requestedFactory: string | null) {
 const url=Deno.env.get('SUPABASE_URL');const serviceKey=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
 if(!url||!serviceKey) throw new HttpError(500,'A central está sem configuração de acesso.');
 const token=request.headers.get('Authorization')?.replace(/^Bearer\s+/i,'');if(!token) throw new HttpError(401,'Entre na sua conta para consultar a central.');
 const db=createClient(url,serviceKey,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data:{user},error}=await db.auth.getUser(token);if(error||!user) throw new HttpError(401,'Sua sessão expirou. Entre novamente.');
 const {data:roles,error:rolesError}=await db.from('user_roles').select('role,factory_id').eq('user_id',user.id);if(rolesError) throw new HttpError(500,'Não foi possível verificar suas permissões.');
 const factory=requestedFactory??roles?.find(r=>['admin','factory_owner'].includes(r.role))?.factory_id;
 if(!factory||!isManager(roles??[],factory)) throw new HttpError(403,'A central de relatórios está disponível apenas para os perfis com acesso administrativo aos relatórios desta fábrica.');
 const {data:f,error:fError}=await db.from('factories').select('id,name').eq('id',factory).maybeSingle();if(fError||!f) throw new HttpError(403,'Fábrica indisponível para esta consulta.');
 if(!roles?.some(r=>r.role==='super_admin')) {const {data:sub,error:subError}=await db.from('subscriptions').select('status').eq('factory_id',factory).maybeSingle();if(subError) throw new HttpError(500,'Não foi possível verificar o acesso da fábrica.');if(sub?.status==='blocked') throw new HttpError(403,'O acesso desta fábrica está bloqueado.');}
 return {db,user,factory,factoryName:f.name};
}
