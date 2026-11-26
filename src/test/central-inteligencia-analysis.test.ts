import { describe,it,expect } from 'vitest';
import { day, idleCustomers, isManager, rankCustomers, resolvePeriod, shiftMonth, summarizeSales, units, paid, type Row } from '../../supabase/functions/_shared/central-ai/analysis';
import { safeCentralPath } from '@/lib/inteligencia/api';
const now=new Date('2026-11-26T15:49:00Z');
const sale=(id:string,date:string,total:number,cliente_id='a'):Row=>({id,created_at:date,total,cliente_id,status:'pendente'});
const customers=[{id:'a',nome:'Cliente A'},{id:'b',nome:'Cliente B'}];
describe('Cálculos exatos da central',()=>{
 it('usa o mês atual, do primeiro dia até hoje',()=>expect(resolvePeriod({period:'mes',start:null,end:null,count:null},now)).toEqual({start:'2026-11-01',end:'2026-11-26'}));
 it('considera UTC-3 nas datas perto da meia-noite',()=>expect(day('2026-11-01T02:59:59Z')).toBe('2026-10-31'));
 it('preserva datas sem horário em despesas e metas',()=>expect(day('2026-11-01')).toBe('2026-11-01'));
 it('considera a segunda-feira como início da semana',()=>expect(resolvePeriod({period:'semana',start:null,end:null,count:null},now).start).toBe('2026-11-23'));
 it('trata meses como calendário, inclusive fevereiro',()=>expect(shiftMonth('2026-03-31',-1)).toBe('2026-02-28'));
 it('exclui vendas canceladas e soma em centavos',()=>{const result=summarizeSales([sale('1','2026-11-01',0.1),sale('2','2026-11-02',0.2),{...sale('3','2026-11-03',100),status:'cancelada'}]);expect(result.total).toBe(30);expect(result.orders).toBe(2);expect(result.ticket).toBe(15);});
 it('não confunde faturamento com recebimentos',()=>{const result=summarizeSales([sale('1','2026-11-01',840)]);expect(result.total).toBe(84000);expect(result.paid).toBe(0);expect(result.debt).toBe(84000);});
 it('não duplica pagamento direto registrado também em abatimento',()=>expect(paid({...sale('1','2026-11-01',840),valor_pago:100},[{venda_id:'1',valor:100}])).toBe(10000));
 it('converte fardos de seis em unidades reais',()=>expect(units({venda_bebida_itens:[{quantidade:4,tipo_venda:'fardo'}]}).bebidas).toBe(24));
 it('usa o tamanho de fardo cadastrado quando não são seis',()=>expect(units({venda_bebida_itens:[{quantidade:2,tipo_venda:'fardo',bebidas:{unidades_fardo:12}}]}).bebidas).toBe(24));
 it('ranking por faturamento não é ranking por pedidos',()=>{const sales=[sale('1','2026-11-01',500,'a'),sale('2','2026-11-02',10,'b'),sale('3','2026-11-03',10,'b')];expect(rankCustomers(sales,customers,'faturamento')[0].id).toBe('a');expect(rankCustomers(sales,customers,'pedidos')[0].id).toBe('b');});
 it('o intervalo usa datas distintas e não duplica compras no mesmo dia',()=>{const ranking=rankCustomers([sale('1','2026-11-01',10),sale('2','2026-11-01',10),sale('3','2026-11-11',10)],customers,'frequencia');expect(ranking[0].interval).toBe(10);});
 for(const threshold of [30,60,90,120,180,365])it(`ociosidade exige mais de ${threshold} dias`,()=>{const date=new Date('2026-11-26T12:00:00Z');date.setUTCDate(date.getUTCDate()-threshold);const exactly=sale('1',date.toISOString(),10);date.setUTCDate(date.getUTCDate()-1);const older=sale('2',date.toISOString(),10,'b');const result=idleCustomers(customers,[exactly,older],'2026-11-26',{days:threshold,months:null});expect(result.map(c=>c.id)).toEqual(['b']);});
 it('separa nunca comprou de ociosidade',()=>expect(idleCustomers(customers,[],'2026-11-26',{days:30,months:null})).toEqual([]));
 it('não marca atraso de recompra sem frequência suficiente',()=>expect(idleCustomers(customers,[sale('1','2026-01-01',10)],'2026-11-26',{days:60,months:null})[0].late).toBe(false));
});
describe('Permissões e navegação da central',()=>{
 it('não autoriza administrador de outra fábrica',()=>expect(isManager([{role:'admin',factory_id:'factory-a'}],'factory-b')).toBe(false));
 it('não dá relatórios administrativos ao perfil de produção',()=>expect(isManager([{role:'producao',factory_id:'factory-a'}],'factory-a')).toBe(false));
 it('autoriza proprietário somente na fábrica vinculada',()=>expect(isManager([{role:'factory_owner',factory_id:'factory-a'}],'factory-a')).toBe(true));
 it('bloqueia links externos e rotas administrativas arbitrárias',()=>{expect(safeCentralPath('https://example.com')).toBe(false);expect(safeCentralPath('/super-admin')).toBe(false);expect(safeCentralPath('/painel/vendas')).toBe(true);});
});
