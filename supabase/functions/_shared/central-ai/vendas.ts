// Sale-launch tools for the Central. Two steps: prepare (read-only preview) then launch,
// which the model may call only after the user explicitly confirms the preview.
// Prices and stock are always computed by the database (calcular_preco / realizar_venda).
type Db = { from: (t: string) => any; rpc: (fn: string, args: Record<string, unknown>) => any };
const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export type ItemIn = { sabor: string; quantidade: number };

function pick<T extends { nome: string }>(rows: T[], wanted: string): T[] {
  const w = norm(wanted);
  const exact = rows.filter(r => norm(r.nome) === w);
  if (exact.length) return exact;
  return rows.filter(r => norm(r.nome).includes(w) || w.includes(norm(r.nome)));
}

async function resolve(db: Db, factory: string, cliente: string, itens: ItemIn[]) {
  const { data: clientes, error } = await db.from('clientes').select('id,nome').eq('factory_id', factory).eq('status', 'ativo');
  if (error) throw new Error('Não foi possível consultar clientes.');
  const c = pick(clientes ?? [], cliente);
  if (c.length === 0) return { erro: `Nenhum cliente ativo encontrado para "${cliente}".` };
  if (c.length > 1) return { erro: 'Mais de um cliente corresponde; peça para o usuário escolher.', opcoes: c.map((x: any) => x.nome) };
  const { data: sabores, error: sErr } = await db.from('sabores').select('id,nome').eq('factory_id', factory).eq('ativo', true);
  if (sErr) throw new Error('Não foi possível consultar sabores.');
  const resolved: { sabor_id: string; nome: string; quantidade: number }[] = [];
  for (const it of itens) {
    if (!Number.isInteger(it.quantidade) || it.quantidade <= 0 || it.quantidade > 100000) return { erro: `Quantidade inválida para ${it.sabor}.` };
    const s = pick(sabores ?? [], it.sabor.replace(/^gelo\s+/i, ''));
    if (s.length !== 1) return { erro: s.length ? `Sabor "${it.sabor}" ambíguo.` : `Sabor "${it.sabor}" não encontrado.`, opcoes: (s.length ? s : sabores ?? []).map((x: any) => x.nome) };
    const dup = resolved.find(r => r.sabor_id === s[0].id);
    if (dup) dup.quantidade += it.quantidade; else resolved.push({ sabor_id: s[0].id, nome: s[0].nome, quantidade: it.quantidade });
  }
  return { cliente: c[0] as { id: string; nome: string }, itens: resolved };
}

export async function prepararVenda(db: Db, factory: string, input: { cliente: string; itens: ItemIn[]; forma_pagamento: string | null; ignorar_estoque: boolean }) {
  const r = await resolve(db, factory, input.cliente, input.itens);
  if ('erro' in r) return r;
  const total = r.itens.reduce((a, i) => a + i.quantidade, 0);
  const linhas = [] as Record<string, unknown>[];
  let soma = 0; const avisos: string[] = [];
  for (const i of r.itens) {
    const { data: preco, error } = await db.rpc('calcular_preco', { p_cliente_id: r.cliente.id, p_sabor_id: i.sabor_id, p_quantidade: total });
    if (error) throw new Error('Não foi possível calcular o preço.');
    const p = Number(preco); soma += p * i.quantidade;
    if (!input.ignorar_estoque) {
      const { data: est } = await db.from('estoque_gelos').select('quantidade').eq('factory_id', factory).eq('sabor_id', i.sabor_id).maybeSingle();
      if ((est?.quantidade ?? 0) < i.quantidade) avisos.push(`Estoque insuficiente de ${i.nome}: disponível ${est?.quantidade ?? 0}.`);
    }
    linhas.push({ Sabor: i.nome, Quantidade: i.quantidade, 'Preço un.': brl(p), Subtotal: brl(p * i.quantidade) });
  }
  return { previa: true, cliente: r.cliente.nome, itens: linhas, total: brl(soma), forma_pagamento: input.forma_pagamento ?? 'não informada', status: 'Pendente', ignorar_estoque: input.ignorar_estoque, avisos,
    instrucao: 'Mostre esta prévia e pergunte se pode lançar. Só chame lancar_venda depois que o usuário confirmar explicitamente.' };
}

export async function lancarVenda(db: Db, factory: string, operador: string, input: { cliente: string; itens: ItemIn[]; forma_pagamento: string | null; ignorar_estoque: boolean; observacoes: string | null }) {
  const r = await resolve(db, factory, input.cliente, input.itens);
  if ('erro' in r) return r;
  const { data: vendaId, error } = await db.rpc('realizar_venda', { p_cliente_id: r.cliente.id, p_operador: operador, p_observacoes: (input.observacoes ?? 'Lançada pela Central de Inteligência').slice(0, 500), p_itens: r.itens.map(i => ({ sabor_id: i.sabor_id, quantidade: i.quantidade })), p_parcelas: null, p_ignorar_estoque: input.ignorar_estoque });
  if (error) return { erro: `A venda não foi lançada: ${error.message}` };
  if (input.forma_pagamento) await db.from('vendas').update({ forma_pagamento: input.forma_pagamento }).eq('id', vendaId).eq('factory_id', factory);
  const { data: v } = await db.from('vendas').select('numero_pedido,total,status').eq('id', vendaId).maybeSingle();
  return { lancada: true, comanda: v?.numero_pedido ? `#${v.numero_pedido}` : null, cliente: r.cliente.nome, total: brl(Number(v?.total ?? 0)), status: v?.status ?? 'pendente', links: [{ label: 'Abrir vendas', path: '/painel/vendas' }] };
}
