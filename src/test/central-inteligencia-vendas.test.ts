import { describe, expect, it } from 'vitest';
import { ignorarEstoqueSolicitado, lancarVenda, pagamentoPendente, prepararVenda } from '../../supabase/functions/_shared/central-ai/vendas';

type Row = Record<string, unknown>;

function mockDb() {
  const updates: Row[] = [];
  const rpcs: { fn: string; args: Record<string, unknown> }[] = [];
  const sale = { numero_pedido: 401, total: 780, status: 'pendente' };
  const query = (rows: Row[]) => ({
    select() { return this; },
    eq() { return this; },
    maybeSingle: async () => ({ data: rows[0] ?? null, error: null }),
    then(resolve: (value: { data: Row[]; error: null }) => unknown) {
      return Promise.resolve(resolve({ data: rows, error: null }));
    },
  });
  const db = {
    updates,
    rpcs,
    from(table: string) {
      if (table === 'clientes') return query([{ id: 'c1', nome: 'PORÃO' }]);
      if (table === 'sabores') return query([{ id: 's1', nome: 'Maçã Verde' }, { id: 's2', nome: 'Maracujá' }]);
      if (table === 'estoque_gelos') return query([{ quantidade: 500 }]);
      if (table === 'vendas') {
        return {
          ...query([sale]),
          update(payload: Row) { updates.push(payload); return query([]); },
        };
      }
      throw new Error(`Tabela inesperada: ${table}`);
    },
    rpc(fn: string, args: Record<string, unknown>) {
      rpcs.push({ fn, args });
      if (fn === 'calcular_preco') return Promise.resolve({ data: 1.95, error: null });
      if (fn === 'realizar_venda') return Promise.resolve({ data: 'v1', error: null });
      throw new Error(`RPC inesperada: ${fn}`);
    },
  };
  return db;
}

const input = {
  cliente: 'porao',
  itens: [{ sabor: 'Maçã Verde', quantidade: 200 }, { sabor: 'maracujá', quantidade: 200 }],
  forma_pagamento: 'pix' as const,
  ignorar_estoque: false,
};

describe('Comanda digitada na Central', () => {
  it('não herda exceção de estoque de outra conversa', () => {
    expect(ignorarEstoqueSolicitado('Lança 200 Maçã Verde e 200 Maracujá pro Porão, Pix, pendente.')).toBe(false);
    expect(ignorarEstoqueSolicitado('Lança a venda e ignore o estoque.')).toBe(true);
    expect(ignorarEstoqueSolicitado('Não ignore o estoque nesta venda.')).toBe(false);
    expect(ignorarEstoqueSolicitado('Lança sem baixa de estoque.')).toBe(true);
    expect(ignorarEstoqueSolicitado('Confirma')).toBe(false);
  });

  it('reconhece cliente e sabores sem depender de acentos e mostra a prévia de R$ 780', async () => {
    const db = mockDb();
    const result = await prepararVenda(db as never, 'f1', input);
    expect(result).toMatchObject({ previa: true, cliente: 'PORÃO', total: expect.stringMatching(/R\$\s*780,00/), forma_pagamento: 'pix', status: 'Pendente' });
    expect(result.itens).toHaveLength(2);
    expect(db.rpcs.filter(r => r.fn === 'calcular_preco').every(r => r.args.p_quantidade === 400)).toBe(true);
  });

  it('lança Pix pendente com os 400 gelos e detalha o pagamento sem quitá-lo', async () => {
    const db = mockDb();
    const result = await lancarVenda(db as never, 'f1', 'Jeandro', { ...input, observacoes: null });
    expect(result).toMatchObject({ lancada: true, comanda: '#401', cliente: 'PORÃO', total: expect.stringMatching(/R\$\s*780,00/), status: 'pendente' });
    expect(db.rpcs.find(r => r.fn === 'realizar_venda')?.args).toMatchObject({
      p_cliente_id: 'c1',
      p_ignorar_estoque: false,
      p_itens: [{ sabor_id: 's1', quantidade: 200 }, { sabor_id: 's2', quantidade: 200 }],
    });
    expect(db.updates).toEqual([pagamentoPendente('pix', 780)]);
    expect(db.updates[0]).toMatchObject({ forma_pagamento: 'pix', status: 'pendente', valor_pago: 0, valor_pix: 780, valor_especie: 0 });
  });

  it('usa A Prazo somente quando a forma digitada for fiado', () => {
    expect(pagamentoPendente('fiado', 780)).toMatchObject({ forma_pagamento: 'fiado', forma_pagamento_tipo: 'aprazo', status: 'pendente', valor_pago: 0 });
  });
});
