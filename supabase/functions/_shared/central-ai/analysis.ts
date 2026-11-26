/** Pure, server-owned calculations; no language-model arithmetic is trusted. */
export type Row = Record<string, unknown>;
export type Cell = string | number | null;
export interface ReportResult {
 title: string; period: { start: string; end: string }; source: string[]; criteria: string;
 queriedAt: string; columns: string[]; rows: Cell[][];
 kpis: { label: string; value: string }[];
 chart?: { label: string; value: number }[];
 links?: { label: string; path: string }[];
 notes?: string[];
}
export const number = (v: unknown): number => { const n = Number(v ?? 0); if (!Number.isFinite(n)) throw new Error('Valor numérico inválido na origem.'); return n; };
export const cents = (v: unknown) => Math.round(number(v) * 100);
export const brl = (v: number) => (v / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const day = (v: string | Date): string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : new Date(new Date(v).getTime() - 3 * 3600000).toISOString().slice(0, 10);
const dateOnly = (s: string) => new Date(`${s}T12:00:00Z`);
export const daysBetween = (a: string, b: string) => Math.round((dateOnly(b).getTime() - dateOnly(a).getTime()) / 86400000);
export const shiftDay = (s: string, days: number) => { const d = dateOnly(s); d.setUTCDate(d.getUTCDate() + days); return d.toISOString().slice(0, 10); };
export const shiftMonth = (s: string, months: number) => { const d = dateOnly(s); const dom = d.getUTCDate(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + months); const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate(); d.setUTCDate(Math.min(dom, last)); return d.toISOString().slice(0, 10); };
export const isManager = (roles: { role: string; factory_id: string | null }[], factory: string) => roles.some(r => r.role === 'super_admin' || (r.factory_id === factory && ['admin', 'factory_owner'].includes(r.role)));
export interface PeriodInput { period: string; start: string | null; end: string | null; count: number | null }
export function resolvePeriod(p: PeriodInput, now = new Date()): { start: string; end: string } {
 const today = day(now); const monthStart = today.slice(0, 7) + '-01'; let start = today; let end = today;
 const count = p.count ?? 30;
 if (!Number.isInteger(count) || count < 1 || count > 10000) throw new Error('Quantidade de períodos inválida.');
 switch(p.period) {
  case 'hoje': break;
  case 'ontem': start = end = shiftDay(today,-1); break;
  case 'semana': start = shiftDay(today, -((dateOnly(today).getUTCDay()+6)%7)); break;
  case 'semana_passada': end=shiftDay(today,-((dateOnly(today).getUTCDay()+6)%7)-1); start=shiftDay(end,-6); break;
  case 'mes': start=monthStart; break;
  case 'mes_passado': start=shiftMonth(monthStart,-1); end=shiftDay(monthStart,-1); break;
  case 'ultimos_dias': start=shiftDay(today,1-count); break;
  case 'ultimos_meses': start=shiftMonth(today,-count); break;
  case 'ano': start=today.slice(0,4)+'-01-01'; break;
  case 'ano_passado': start=String(Number(today.slice(0,4))-1)+'-01-01'; end=start.slice(0,4)+'-12-31'; break;
  case 'historico': start='1900-01-01'; break;
  case 'personalizado': if(!p.start || !p.end) throw new Error('Informe as duas datas do período.'); start=p.start; end=p.end; break;
  default: throw new Error('Período não reconhecido.');
 }
 for(const value of [start,end]) if(!/^\d{4}-\d{2}-\d{2}$/.test(value) || dateOnly(value).toISOString().slice(0,10)!==value) throw new Error('Data inválida.');
 if(start>end) throw new Error('O início do período deve preceder o fim.');
 return {start,end};
}
export const previousPeriod = (p: {start:string;end:string}) => ({start:shiftDay(p.start,-(daysBetween(p.start,p.end)+1)), end:shiftDay(p.start,-1)});
export const inPeriod = (date: unknown, p: {start:string;end:string}) => typeof date==='string' && day(date)>=p.start && day(date)<=p.end;
const arr = (v: unknown): Row[] => Array.isArray(v) ? v as Row[] : [];
const nested = (v: unknown): Row => typeof v==='object' && v!==null && !Array.isArray(v) ? v as Row : {};
export function units(sale: Row): { gelos: number; bebidas: number; cubos: number } {
 return {gelos:arr(sale.venda_itens).reduce((s,i)=>s+number(i.quantidade),0),
 bebidas:arr(sale.venda_bebida_itens).reduce((s,i)=>s+number(i.quantidade)*(i.tipo_venda==='fardo' ? number(nested(i.bebidas).unidades_fardo)||6 : 1),0),
 cubos:arr(sale.venda_gelo_cubo_itens).reduce((s,i)=>s+number(i.quantidade),0)};
}
export function paid(sale: Row, abatements: Row[]): number {
 const total=cents(sale.total); const recorded=abatements.filter(a=>a.venda_id===sale.id).reduce((s,a)=>s+cents(a.valor),0);
 return Math.max(recorded,cents(sale.valor_pago),sale.status==='paga'?total:0);
}
export function summarizeSales(sales: Row[], abatements: Row[] = []) {
 const valid=sales.filter(v=>v.status!=='cancelada'); const total=valid.reduce((s,v)=>s+cents(v.total),0);
 const paidValue=valid.reduce((s,v)=>s+paid(v,abatements),0); const debt=valid.reduce((s,v)=>s+(v.status==='paga'?0:Math.max(0,cents(v.total)-paid(v,abatements))),0);
 return {sales:valid,total,orders:valid.length,ticket:valid.length?Math.round(total/valid.length):0,paid:paidValue,debt};
}
export function rankCustomers(sales: Row[], customers: Row[], metric: string, prior: Row[] = []) {
 const map=new Map<string, Row[]>(); for(const v of sales.filter(v=>v.status!=='cancelada')) { const id=String(v.cliente_id); map.set(id,[...(map.get(id)??[]),v]); }
 const priorTotals=new Map<string,number>(); for(const v of prior.filter(v=>v.status!=='cancelada')) priorTotals.set(String(v.cliente_id),(priorTotals.get(String(v.cliente_id))??0)+cents(v.total));
 const rows=[...map].map(([id,vs])=>{const total=vs.reduce((s,v)=>s+cents(v.total),0); const dates=[...new Set(vs.map(v=>day(String(v.created_at))))].sort(); const interval=dates.length>1?daysBetween(dates[0],dates[dates.length-1])/(dates.length-1):null;
 const quantities=vs.reduce((s,v)=>{const u=units(v);return s+u.gelos+u.bebidas+u.cubos;},0); const before=priorTotals.get(id)??0;
 return {id,name:String(customers.find(c=>c.id===id)?.nome??'Cliente não encontrado'), total,orders:vs.length,units:quantities,ticket:Math.round(total/vs.length),interval,growth:total-before,growthPct:before?Math.round((total-before)/before*10000)/100:null};});
 rows.sort((a,b)=>metric==='frequencia' ? (a.interval??Infinity)-(b.interval??Infinity) : metric==='pedidos'?b.orders-a.orders:metric==='volume'?b.units-a.units:metric==='ticket'?b.ticket-a.ticket:metric==='crescimento'?b.growth-a.growth:b.total-a.total);
 return rows;
}
export function idleCustomers(customers: Row[], sales: Row[], today: string, threshold: { days: number | null; months: number | null }) {
 const cutoff=threshold.months!==null?shiftMonth(today,-threshold.months):shiftDay(today,-(threshold.days??30));
 return customers.map(c=>{const vs=sales.filter(v=>v.cliente_id===c.id&&v.status!=='cancelada');const dates=[...new Set(vs.map(v=>day(String(v.created_at))))].sort();const last=dates.at(-1)??null;const interval=dates.length>1?daysBetween(dates[0],dates[dates.length-1])/(dates.length-1):null;
 const total=vs.reduce((s,v)=>s+cents(v.total),0);const days=last?daysBetween(last,today):null;return {id:String(c.id),name:String(c.nome),last,days,total,orders:vs.length,ticket:vs.length?Math.round(total/vs.length):0,interval,late:days!==null&&interval!==null&&days>interval,expected:last&&interval!==null?shiftDay(last,Math.round(interval)):null,never:!last};})
 .filter(c=>c.last!==null&&c.last<cutoff).sort((a,b)=>(b.days??0)-(a.days??0));
}
export function productRanking(sales: Row[]) {
 const map=new Map<string,{name:string;category:string;quantity:number;total:number}>();
 for(const v of sales.filter(v=>v.status!=='cancelada')) for(const [key,category] of [['venda_itens','Gelos Saborizados'],['venda_bebida_itens','Bebidas'],['venda_gelo_cubo_itens','Gelo em Cubo']]) for(const i of arr(v[key])) {
 const name=String(i.nome??nested(i.sabores).nome??i.tamanho??'Produto'); const id=category+':'+String(i.sabor_id??i.bebida_id??name); const found=map.get(id)??{name,category,quantity:0,total:0};
 found.quantity+=number(i.quantidade)*(category==='Bebidas'&&i.tipo_venda==='fardo'?(number(nested(i.bebidas).unidades_fardo)||6):1);found.total+=cents(i.subtotal);map.set(id,found);
 }
 return [...map.values()].sort((a,b)=>b.quantity-a.quantity);
}
