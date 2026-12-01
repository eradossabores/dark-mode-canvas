export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      abatimentos_historico: {
        Row: {
          created_at: string
          factory_id: string | null
          forma_pagamento: string
          id: string
          valor: number
          valor_especie: number | null
          valor_pix: number | null
          venda_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          factory_id?: string | null
          forma_pagamento?: string
          id?: string
          valor: number
          valor_especie?: number | null
          valor_pix?: number | null
          venda_id: string
        }
        Update: {
          created_at?: string
          factory_id?: string | null
          forma_pagamento?: string
          id?: string
          valor?: number
          valor_especie?: number | null
          valor_pix?: number | null
          venda_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "abatimentos_historico_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "abatimentos_historico_venda_id_fkey"
            columns: ["venda_id"]
            isOneToOne: false
            referencedRelation: "vendas"
            referencedColumns: ["id"]
          },
        ]
      }
      access_requests: {
        Row: {
          created_at: string
          email: string
          id: string
          nome: string | null
          role_solicitado: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          nome?: string | null
          role_solicitado?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          nome?: string | null
          role_solicitado?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_access_blocks: {
        Row: {
          created_at: string
          deleted_at: string | null
          factory_id: string
          id: string
          kind: string
          message: string
          status_code: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          factory_id: string
          id?: string
          kind: string
          message: string
          status_code: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          factory_id?: string
          id?: string
          kind?: string
          message?: string
          status_code?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_access_blocks_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_conversations: {
        Row: {
          created_at: string
          deleted_at: string | null
          factory_id: string
          id: string
          messages: NonNullable<Json>
          responding: boolean
          responding_since: string | null
          revision: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          factory_id: string
          id?: string
          messages?: NonNullable<Json>
          responding?: boolean
          responding_since?: string | null
          revision?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          factory_id?: string
          id?: string
          messages?: NonNullable<Json>
          responding?: boolean
          responding_since?: string | null
          revision?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_conversations_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      ajuda_custo_vendedor: {
        Row: {
          created_at: string
          factory_id: string | null
          id: string
          semana_inicio: string
          status: string
          valor: number
          vendedor_user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          factory_id?: string | null
          id?: string
          semana_inicio: string
          status?: string
          valor?: number
          vendedor_user_id: string
        }
        Update: {
          created_at?: string
          factory_id?: string | null
          id?: string
          semana_inicio?: string
          status?: string
          valor?: number
          vendedor_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ajuda_custo_vendedor_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      alertas_financeiros: {
        Row: {
          cliente_id: string | null
          created_at: string
          factory_id: string
          id: string
          lida: boolean
          mensagem: string
          tipo: string
          venda_id: string | null
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          created_at?: string
          factory_id: string
          id?: string
          lida?: boolean
          mensagem: string
          tipo: string
          venda_id?: string | null
        }
        Update: {
          cliente_id?: string | null
          created_at?: string
          factory_id?: string
          id?: string
          lida?: boolean
          mensagem?: string
          tipo?: string
          venda_id?: string | null
        }
        Relationships: []
      }
      auditoria: {
        Row: {
          acao: string
          created_at: string
          descricao: string | null
          dispositivo: string | null
          factory_id: string | null
          id: string
          modulo: string
          registro_afetado: string | null
          usuario_nome: string
        }
        ComputedFields: never
        Insert: {
          acao: string
          created_at?: string
          descricao?: string | null
          dispositivo?: string | null
          factory_id?: string | null
          id?: string
          modulo: string
          registro_afetado?: string | null
          usuario_nome?: string
        }
        Update: {
          acao?: string
          created_at?: string
          descricao?: string | null
          dispositivo?: string | null
          factory_id?: string | null
          id?: string
          modulo?: string
          registro_afetado?: string | null
          usuario_nome?: string
        }
        Relationships: [
          {
            foreignKeyName: "auditoria_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      avarias: {
        Row: {
          created_at: string
          factory_id: string | null
          id: string
          motivo: string
          operador: string
          quantidade: number
          sabor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          factory_id?: string | null
          id?: string
          motivo: string
          operador?: string
          quantidade: number
          sabor_id: string
        }
        Update: {
          created_at?: string
          factory_id?: string | null
          id?: string
          motivo?: string
          operador?: string
          quantidade?: number
          sabor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "avarias_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "avarias_sabor_id_fkey"
            columns: ["sabor_id"]
            isOneToOne: false
            referencedRelation: "sabores"
            referencedColumns: ["id"]
          },
        ]
      }
      bebidas: {
        Row: {
          ativo: boolean
          created_at: string
          descricao: string | null
          factory_id: string
          id: string
          nome: string
          preco: number
          preco_fardo: number | null
          unidades_fardo: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          factory_id: string
          id?: string
          nome: string
          preco?: number
          preco_fardo?: number | null
          unidades_fardo?: number
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          descricao?: string | null
          factory_id?: string
          id?: string
          nome?: string
          preco?: number
          preco_fardo?: number | null
          unidades_fardo?: number
          updated_at?: string
        }
        Relationships: []
      }
      bonus_metas_vendedor: {
        Row: {
          created_at: string
          factory_id: string | null
          id: string
          mes_referencia: string
          status: string
          unidades_vendidas: number
          updated_at: string
          valor_bonus: number
          vendedor_user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          factory_id?: string | null
          id?: string
          mes_referencia: string
          status?: string
          unidades_vendidas?: number
          updated_at?: string
          valor_bonus?: number
          vendedor_user_id: string
        }
        Update: {
          created_at?: string
          factory_id?: string | null
          id?: string
          mes_referencia?: string
          status?: string
          unidades_vendidas?: number
          updated_at?: string
          valor_bonus?: number
          vendedor_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bonus_metas_vendedor_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      cliente_gelo_cubo_preco: {
        Row: {
          cliente_id: string
          created_at: string
          factory_id: string | null
          id: string
          preco: number
          tamanho: string
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          created_at?: string
          factory_id?: string | null
          id?: string
          preco?: number
          tamanho: string
        }
        Update: {
          cliente_id?: string
          created_at?: string
          factory_id?: string | null
          id?: string
          preco?: number
          tamanho?: string
        }
        Relationships: [
          {
            foreignKeyName: "cliente_gelo_cubo_preco_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cliente_gelo_cubo_preco_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      cliente_preco_sabor: {
        Row: {
          cliente_id: string
          factory_id: string | null
          id: string
          preco_unitario: number
          sabor_id: string
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          factory_id?: string | null
          id?: string
          preco_unitario: number
          sabor_id: string
        }
        Update: {
          cliente_id?: string
          factory_id?: string | null
          id?: string
          preco_unitario?: number
          sabor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cliente_preco_sabor_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cliente_preco_sabor_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cliente_preco_sabor_sabor_id_fkey"
            columns: ["sabor_id"]
            isOneToOne: false
            referencedRelation: "sabores"
            referencedColumns: ["id"]
          },
        ]
      }
      cliente_tabela_preco: {
        Row: {
          cliente_id: string
          factory_id: string | null
          id: string
          preco_unitario: number
          quantidade_minima: number
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          factory_id?: string | null
          id?: string
          preco_unitario: number
          quantidade_minima: number
        }
        Update: {
          cliente_id?: string
          factory_id?: string | null
          id?: string
          preco_unitario?: number
          quantidade_minima?: number
        }
        Relationships: [
          {
            foreignKeyName: "cliente_tabela_preco_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cliente_tabela_preco_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      cliente_vendedor: {
        Row: {
          cliente_id: string
          created_at: string
          factory_id: string | null
          id: string
          vendedor_user_id: string
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          created_at?: string
          factory_id?: string | null
          id?: string
          vendedor_user_id: string
        }
        Update: {
          cliente_id?: string
          created_at?: string
          factory_id?: string | null
          id?: string
          vendedor_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cliente_vendedor_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cliente_vendedor_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      clientes: {
        Row: {
          bairro: string | null
          cep: string | null
          cidade: string | null
          conversao_automatica_prazo: boolean
          cpf_cnpj: string | null
          created_at: string
          created_by: string | null
          email: string | null
          endereco: string | null
          estado: string | null
          factory_id: string | null
          freezer_identificacao: string | null
          id: string
          latitude: number | null
          limite_credito: number | null
          longitude: number | null
          nome: string
          observacoes: string | null
          possui_freezer: boolean
          preco_padrao_personalizado: number | null
          preco_unidade_aprazo: number | null
          preco_unidade_avista: number | null
          saldo_devedor_atual: number | null
          status: Database["public"]["Enums"]["status_cliente"]
          status_financeiro: string
          telefone: string | null
          ultima_compra: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          conversao_automatica_prazo?: boolean
          cpf_cnpj?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          endereco?: string | null
          estado?: string | null
          factory_id?: string | null
          freezer_identificacao?: string | null
          id?: string
          latitude?: number | null
          limite_credito?: number | null
          longitude?: number | null
          nome: string
          observacoes?: string | null
          possui_freezer?: boolean
          preco_padrao_personalizado?: number | null
          preco_unidade_aprazo?: number | null
          preco_unidade_avista?: number | null
          saldo_devedor_atual?: number | null
          status?: Database["public"]["Enums"]["status_cliente"]
          status_financeiro?: string
          telefone?: string | null
          ultima_compra?: string | null
          updated_at?: string
        }
        Update: {
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          conversao_automatica_prazo?: boolean
          cpf_cnpj?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          endereco?: string | null
          estado?: string | null
          factory_id?: string | null
          freezer_identificacao?: string | null
          id?: string
          latitude?: number | null
          limite_credito?: number | null
          longitude?: number | null
          nome?: string
          observacoes?: string | null
          possui_freezer?: boolean
          preco_padrao_personalizado?: number | null
          preco_unidade_aprazo?: number | null
          preco_unidade_avista?: number | null
          saldo_devedor_atual?: number | null
          status?: Database["public"]["Enums"]["status_cliente"]
          status_financeiro?: string
          telefone?: string | null
          ultima_compra?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "clientes_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      comissoes_config: {
        Row: {
          created_at: string
          factory_id: string
          id: string
          percentual: number
          updated_at: string
          vendedor_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          factory_id: string
          id?: string
          percentual?: number
          updated_at?: string
          vendedor_user_id?: string | null
        }
        Update: {
          created_at?: string
          factory_id?: string
          id?: string
          percentual?: number
          updated_at?: string
          vendedor_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "comissoes_config_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      comissoes_vendas: {
        Row: {
          created_at: string
          factory_id: string | null
          faixa: string
          id: string
          pago_em: string | null
          quantidade_unidades: number
          recorrente: boolean
          status: string
          valor_base: number
          valor_comissao: number
          venda_id: string
          vendedor_user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          factory_id?: string | null
          faixa: string
          id?: string
          pago_em?: string | null
          quantidade_unidades?: number
          recorrente?: boolean
          status?: string
          valor_base: number
          valor_comissao: number
          venda_id: string
          vendedor_user_id: string
        }
        Update: {
          created_at?: string
          factory_id?: string | null
          faixa?: string
          id?: string
          pago_em?: string | null
          quantidade_unidades?: number
          recorrente?: boolean
          status?: string
          valor_base?: number
          valor_comissao?: number
          venda_id?: string
          vendedor_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comissoes_vendas_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comissoes_vendas_venda_id_fkey"
            columns: ["venda_id"]
            isOneToOne: false
            referencedRelation: "vendas"
            referencedColumns: ["id"]
          },
        ]
      }
      compras: {
        Row: {
          created_at: string
          custo_total_com_frete: number
          custo_unitario_com_frete: number
          data_fabricacao: string | null
          data_prevista_chegada: string | null
          data_recebimento: string | null
          data_vencimento: string | null
          factory_id: string | null
          fornecedor_id: string | null
          id: string
          item_id: string | null
          item_nome: string
          numero_lote: string | null
          observacoes: string | null
          quantidade: number
          quantidade_recebida: number | null
          recebido_por: string | null
          status_recebimento: string
          tem_frete: boolean
          tipo: string
          transportadora: string | null
          unidade: string | null
          updated_at: string
          valor_frete: number
          valor_ipi: number
          valor_total: number
          valor_unitario: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          custo_total_com_frete?: number
          custo_unitario_com_frete?: number
          data_fabricacao?: string | null
          data_prevista_chegada?: string | null
          data_recebimento?: string | null
          data_vencimento?: string | null
          factory_id?: string | null
          fornecedor_id?: string | null
          id?: string
          item_id?: string | null
          item_nome: string
          numero_lote?: string | null
          observacoes?: string | null
          quantidade?: number
          quantidade_recebida?: number | null
          recebido_por?: string | null
          status_recebimento?: string
          tem_frete?: boolean
          tipo?: string
          transportadora?: string | null
          unidade?: string | null
          updated_at?: string
          valor_frete?: number
          valor_ipi?: number
          valor_total?: number
          valor_unitario?: number
        }
        Update: {
          created_at?: string
          custo_total_com_frete?: number
          custo_unitario_com_frete?: number
          data_fabricacao?: string | null
          data_prevista_chegada?: string | null
          data_recebimento?: string | null
          data_vencimento?: string | null
          factory_id?: string | null
          fornecedor_id?: string | null
          id?: string
          item_id?: string | null
          item_nome?: string
          numero_lote?: string | null
          observacoes?: string | null
          quantidade?: number
          quantidade_recebida?: number | null
          recebido_por?: string | null
          status_recebimento?: string
          tem_frete?: boolean
          tipo?: string
          transportadora?: string | null
          unidade?: string | null
          updated_at?: string
          valor_frete?: number
          valor_ipi?: number
          valor_total?: number
          valor_unitario?: number
        }
        Relationships: [
          {
            foreignKeyName: "compras_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compras_fornecedor_id_fkey"
            columns: ["fornecedor_id"]
            isOneToOne: false
            referencedRelation: "fornecedores"
            referencedColumns: ["id"]
          },
        ]
      }
      contas_a_pagar: {
        Row: {
          ativa: boolean
          categoria: string
          created_at: string
          descricao: string
          factory_id: string | null
          id: string
          mes_referencia: string | null
          pago_mes: boolean
          parcela_atual: number | null
          proxima_parcela_data: string | null
          responsavel: string | null
          tipo: string
          total_parcelas: number | null
          updated_at: string
          valor_parcela: number
          valor_restante: number | null
          valor_total: number | null
        }
        ComputedFields: never
        Insert: {
          ativa?: boolean
          categoria?: string
          created_at?: string
          descricao: string
          factory_id?: string | null
          id?: string
          mes_referencia?: string | null
          pago_mes?: boolean
          parcela_atual?: number | null
          proxima_parcela_data?: string | null
          responsavel?: string | null
          tipo?: string
          total_parcelas?: number | null
          updated_at?: string
          valor_parcela?: number
          valor_restante?: number | null
          valor_total?: number | null
        }
        Update: {
          ativa?: boolean
          categoria?: string
          created_at?: string
          descricao?: string
          factory_id?: string | null
          id?: string
          mes_referencia?: string | null
          pago_mes?: boolean
          parcela_atual?: number | null
          proxima_parcela_data?: string | null
          responsavel?: string | null
          tipo?: string
          total_parcelas?: number | null
          updated_at?: string
          valor_parcela?: number
          valor_restante?: number | null
          valor_total?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "contas_a_pagar_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      contato_landing: {
        Row: {
          created_at: string
          email: string
          factory_id: string | null
          id: string
          mensagem: string
          nome: string
          telefone: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          factory_id?: string | null
          id?: string
          mensagem: string
          nome: string
          telefone?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          factory_id?: string | null
          id?: string
          mensagem?: string
          nome?: string
          telefone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contato_landing_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      decisoes_producao: {
        Row: {
          ajuste: number | null
          created_at: string
          dia_semana: number
          dias_cobertura: number
          estoque_no_momento: number
          factory_id: string | null
          id: string
          lotes_autorizados: number
          lotes_sugeridos: number
          media_diaria: number
          operador: string
          sabor_id: string
          sabor_nome: string
          vendas_7d: number
        }
        ComputedFields: never
        Insert: {
          ajuste?: never
          created_at?: string
          dia_semana: number
          dias_cobertura?: number
          estoque_no_momento?: number
          factory_id?: string | null
          id?: string
          lotes_autorizados?: number
          lotes_sugeridos?: number
          media_diaria?: number
          operador?: string
          sabor_id: string
          sabor_nome: string
          vendas_7d?: number
        }
        Update: {
          ajuste?: never
          created_at?: string
          dia_semana?: number
          dias_cobertura?: number
          estoque_no_momento?: number
          factory_id?: string | null
          id?: string
          lotes_autorizados?: number
          lotes_sugeridos?: number
          media_diaria?: number
          operador?: string
          sabor_id?: string
          sabor_nome?: string
          vendas_7d?: number
        }
        Relationships: [
          {
            foreignKeyName: "decisoes_producao_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "decisoes_producao_sabor_id_fkey"
            columns: ["sabor_id"]
            isOneToOne: false
            referencedRelation: "sabores"
            referencedColumns: ["id"]
          },
        ]
      }
      despesas: {
        Row: {
          categoria: string
          created_at: string
          data_despesa: string
          descricao: string
          factory_id: string | null
          forma_pagamento: string
          id: string
          observacoes: string | null
          pago: boolean
          responsavel: string | null
          updated_at: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          categoria?: string
          created_at?: string
          data_despesa?: string
          descricao: string
          factory_id?: string | null
          forma_pagamento?: string
          id?: string
          observacoes?: string | null
          pago?: boolean
          responsavel?: string | null
          updated_at?: string
          valor?: number
        }
        Update: {
          categoria?: string
          created_at?: string
          data_despesa?: string
          descricao?: string
          factory_id?: string | null
          forma_pagamento?: string
          id?: string
          observacoes?: string | null
          pago?: boolean
          responsavel?: string | null
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "despesas_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      embalagens: {
        Row: {
          created_at: string
          estoque_atual: number
          estoque_minimo: number
          factory_id: string | null
          id: string
          nome: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          estoque_atual?: number
          estoque_minimo?: number
          factory_id?: string | null
          id?: string
          nome: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          estoque_atual?: number
          estoque_minimo?: number
          factory_id?: string | null
          id?: string
          nome?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "embalagens_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      estoque_freezer: {
        Row: {
          cliente_id: string
          factory_id: string | null
          id: string
          quantidade: number
          sabor_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          factory_id?: string | null
          id?: string
          quantidade?: number
          sabor_id: string
          updated_at?: string
        }
        Update: {
          cliente_id?: string
          factory_id?: string | null
          id?: string
          quantidade?: number
          sabor_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "estoque_freezer_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "estoque_freezer_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "estoque_freezer_sabor_id_fkey"
            columns: ["sabor_id"]
            isOneToOne: false
            referencedRelation: "sabores"
            referencedColumns: ["id"]
          },
        ]
      }
      estoque_gelo_cubo: {
        Row: {
          factory_id: string
          id: string
          quantidade: number
          tamanho: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          factory_id: string
          id?: string
          quantidade?: number
          tamanho: string
          updated_at?: string
        }
        Update: {
          factory_id?: string
          id?: string
          quantidade?: number
          tamanho?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "estoque_gelo_cubo_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      estoque_gelos: {
        Row: {
          factory_id: string | null
          id: string
          quantidade: number
          sabor_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          factory_id?: string | null
          id?: string
          quantidade?: number
          sabor_id: string
          updated_at?: string
        }
        Update: {
          factory_id?: string | null
          id?: string
          quantidade?: number
          sabor_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "estoque_gelos_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "estoque_gelos_sabor_id_fkey"
            columns: ["sabor_id"]
            isOneToOne: true
            referencedRelation: "sabores"
            referencedColumns: ["id"]
          },
        ]
      }
      estoque_sacos: {
        Row: {
          factory_id: string | null
          id: string
          quantidade: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          factory_id?: string | null
          id?: string
          quantidade?: number
          updated_at?: string
        }
        Update: {
          factory_id?: string | null
          id?: string
          quantidade?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "estoque_sacos_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: true
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      factories: {
        Row: {
          bairro: string | null
          cep: string | null
          cidade: string | null
          cnpj: string | null
          created_at: string | null
          emite_nfe: boolean
          endereco: string | null
          estado: string | null
          id: string
          latitude: number | null
          logo_url: string | null
          longitude: number | null
          max_collaborators: number | null
          name: string
          owner_id: string
          theme: Json | null
          unidades_por_saco: number
          updated_at: string | null
          usa_sacos: boolean
          vende_gelo_cubo: boolean
        }
        ComputedFields: never
        Insert: {
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          cnpj?: string | null
          created_at?: string | null
          emite_nfe?: boolean
          endereco?: string | null
          estado?: string | null
          id?: string
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          max_collaborators?: number | null
          name: string
          owner_id: string
          theme?: Json | null
          unidades_por_saco?: number
          updated_at?: string | null
          usa_sacos?: boolean
          vende_gelo_cubo?: boolean
        }
        Update: {
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          cnpj?: string | null
          created_at?: string | null
          emite_nfe?: boolean
          endereco?: string | null
          estado?: string | null
          id?: string
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          max_collaborators?: number | null
          name?: string
          owner_id?: string
          theme?: Json | null
          unidades_por_saco?: number
          updated_at?: string | null
          usa_sacos?: boolean
          vende_gelo_cubo?: boolean
        }
        Relationships: []
      }
      factory_preco_sabor: {
        Row: {
          created_at: string
          factory_id: string | null
          id: string
          preco_unitario: number
          sabor_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          factory_id?: string | null
          id?: string
          preco_unitario: number
          sabor_id?: string | null
        }
        Update: {
          created_at?: string
          factory_id?: string | null
          id?: string
          preco_unitario?: number
          sabor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "factory_preco_sabor_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "factory_preco_sabor_sabor_id_fkey"
            columns: ["sabor_id"]
            isOneToOne: false
            referencedRelation: "sabores"
            referencedColumns: ["id"]
          },
        ]
      }
      factory_pricing_tiers: {
        Row: {
          created_at: string
          factory_id: string | null
          id: string
          preco_unitario: number
          quantidade_minima: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          factory_id?: string | null
          id?: string
          preco_unitario?: number
          quantidade_minima?: number
        }
        Update: {
          created_at?: string
          factory_id?: string | null
          id?: string
          preco_unitario?: number
          quantidade_minima?: number
        }
        Relationships: [
          {
            foreignKeyName: "factory_pricing_tiers_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      factory_secrets: {
        Row: {
          created_at: string
          factory_id: string
          id: string
          nfe_api_key: string | null
          nfe_company_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          factory_id: string
          id?: string
          nfe_api_key?: string | null
          nfe_company_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          factory_id?: string
          id?: string
          nfe_api_key?: string | null
          nfe_company_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "factory_secrets_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: true
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      followup_mensagens: {
        Row: {
          created_at: string
          data_agendada: string
          data_envio: string | null
          factory_id: string | null
          id: string
          mensagem_editada: string | null
          mensagem_gerada: string
          prospecto_id: string
          resposta_cliente: string | null
          resultado: string | null
          status: string
          tom: string | null
          updated_at: string
          visita_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_agendada: string
          data_envio?: string | null
          factory_id?: string | null
          id?: string
          mensagem_editada?: string | null
          mensagem_gerada: string
          prospecto_id: string
          resposta_cliente?: string | null
          resultado?: string | null
          status?: string
          tom?: string | null
          updated_at?: string
          visita_id?: string | null
        }
        Update: {
          created_at?: string
          data_agendada?: string
          data_envio?: string | null
          factory_id?: string | null
          id?: string
          mensagem_editada?: string | null
          mensagem_gerada?: string
          prospecto_id?: string
          resposta_cliente?: string | null
          resultado?: string | null
          status?: string
          tom?: string | null
          updated_at?: string
          visita_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "followup_mensagens_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "followup_mensagens_prospecto_id_fkey"
            columns: ["prospecto_id"]
            isOneToOne: false
            referencedRelation: "prospectos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "followup_mensagens_visita_id_fkey"
            columns: ["visita_id"]
            isOneToOne: false
            referencedRelation: "prospecto_visitas"
            referencedColumns: ["id"]
          },
        ]
      }
      fornecedores: {
        Row: {
          ativo: boolean
          created_at: string
          email: string | null
          factory_id: string | null
          id: string
          nome: string
          observacoes: string | null
          telefone: string | null
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          email?: string | null
          factory_id?: string | null
          id?: string
          nome: string
          observacoes?: string | null
          telefone?: string | null
          tipo?: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          email?: string | null
          factory_id?: string | null
          id?: string
          nome?: string
          observacoes?: string | null
          telefone?: string | null
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fornecedores_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      funcionarios: {
        Row: {
          ativo: boolean
          created_at: string
          factory_id: string | null
          id: string
          nome: string
          setor: string
          tipo_pagamento: Database["public"]["Enums"]["tipo_pagamento_funcionario"]
          updated_at: string
          valor_pagamento: number
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          factory_id?: string | null
          id?: string
          nome: string
          setor?: string
          tipo_pagamento?: Database["public"]["Enums"]["tipo_pagamento_funcionario"]
          updated_at?: string
          valor_pagamento?: number
        }
        Update: {
          ativo?: boolean
          created_at?: string
          factory_id?: string | null
          id?: string
          nome?: string
          setor?: string
          tipo_pagamento?: Database["public"]["Enums"]["tipo_pagamento_funcionario"]
          updated_at?: string
          valor_pagamento?: number
        }
        Relationships: [
          {
            foreignKeyName: "funcionarios_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      gelo_cubo_precos: {
        Row: {
          created_at: string
          factory_id: string
          id: string
          preco: number
          tamanho: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          factory_id: string
          id?: string
          preco?: number
          tamanho: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          factory_id?: string
          id?: string
          preco?: number
          tamanho?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gelo_cubo_precos_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      invites: {
        Row: {
          created_at: string
          created_by: string
          expires_at: string
          id: string
          role: string
          token: string
          used_at: string | null
          used_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          expires_at?: string
          id?: string
          role?: string
          token?: string
          used_at?: string | null
          used_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string
          expires_at?: string
          id?: string
          role?: string
          token?: string
          used_at?: string | null
          used_by?: string | null
        }
        Relationships: []
      }
      materias_primas: {
        Row: {
          created_at: string
          estoque_atual: number
          estoque_minimo: number
          factory_id: string | null
          id: string
          nome: string
          unidade: Database["public"]["Enums"]["unidade_medida"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          estoque_atual?: number
          estoque_minimo?: number
          factory_id?: string | null
          id?: string
          nome: string
          unidade?: Database["public"]["Enums"]["unidade_medida"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          estoque_atual?: number
          estoque_minimo?: number
          factory_id?: string | null
          id?: string
          nome?: string
          unidade?: Database["public"]["Enums"]["unidade_medida"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "materias_primas_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      metas_operacao_externa: {
        Row: {
          auxiliar_user_id: string
          created_at: string
          factory_id: string
          id: string
          mes: string
          meta_clientes_visitados: number | null
          meta_novos_clientes: number | null
          meta_pct_checklist: number | null
          meta_prospeccoes: number | null
          meta_reducao_ruptura: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auxiliar_user_id: string
          created_at?: string
          factory_id: string
          id?: string
          mes: string
          meta_clientes_visitados?: number | null
          meta_novos_clientes?: number | null
          meta_pct_checklist?: number | null
          meta_prospeccoes?: number | null
          meta_reducao_ruptura?: number | null
          updated_at?: string
        }
        Update: {
          auxiliar_user_id?: string
          created_at?: string
          factory_id?: string
          id?: string
          mes?: string
          meta_clientes_visitados?: number | null
          meta_novos_clientes?: number | null
          meta_pct_checklist?: number | null
          meta_prospeccoes?: number | null
          meta_reducao_ruptura?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "metas_operacao_externa_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      metas_vendas: {
        Row: {
          created_at: string
          factory_id: string
          id: string
          mes: string
          updated_at: string
          valor_meta: number
          vendedor_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          factory_id: string
          id?: string
          mes: string
          updated_at?: string
          valor_meta?: number
          vendedor_user_id?: string | null
        }
        Update: {
          created_at?: string
          factory_id?: string
          id?: string
          mes?: string
          updated_at?: string
          valor_meta?: number
          vendedor_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "metas_vendas_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      movimentacoes_estoque: {
        Row: {
          created_at: string
          factory_id: string | null
          id: string
          item_id: string
          operador: string
          quantidade: number
          referencia: string | null
          referencia_id: string | null
          tipo_item: Database["public"]["Enums"]["tipo_item_estoque"]
          tipo_movimentacao: Database["public"]["Enums"]["tipo_movimentacao"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          factory_id?: string | null
          id?: string
          item_id: string
          operador?: string
          quantidade: number
          referencia?: string | null
          referencia_id?: string | null
          tipo_item: Database["public"]["Enums"]["tipo_item_estoque"]
          tipo_movimentacao: Database["public"]["Enums"]["tipo_movimentacao"]
        }
        Update: {
          created_at?: string
          factory_id?: string | null
          id?: string
          item_id?: string
          operador?: string
          quantidade?: number
          referencia?: string | null
          referencia_id?: string | null
          tipo_item?: Database["public"]["Enums"]["tipo_item_estoque"]
          tipo_movimentacao?: Database["public"]["Enums"]["tipo_movimentacao"]
        }
        Relationships: [
          {
            foreignKeyName: "movimentacoes_estoque_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      notas_fiscais: {
        Row: {
          chave_acesso: string | null
          cliente_cpf_cnpj: string | null
          cliente_nome: string | null
          created_at: string
          erro_mensagem: string | null
          factory_id: string | null
          id: string
          nfe_io_id: string | null
          numero: string | null
          pdf_url: string | null
          serie: string | null
          status: string
          updated_at: string
          valor_total: number
          venda_id: string | null
          xml_url: string | null
        }
        ComputedFields: never
        Insert: {
          chave_acesso?: string | null
          cliente_cpf_cnpj?: string | null
          cliente_nome?: string | null
          created_at?: string
          erro_mensagem?: string | null
          factory_id?: string | null
          id?: string
          nfe_io_id?: string | null
          numero?: string | null
          pdf_url?: string | null
          serie?: string | null
          status?: string
          updated_at?: string
          valor_total?: number
          venda_id?: string | null
          xml_url?: string | null
        }
        Update: {
          chave_acesso?: string | null
          cliente_cpf_cnpj?: string | null
          cliente_nome?: string | null
          created_at?: string
          erro_mensagem?: string | null
          factory_id?: string | null
          id?: string
          nfe_io_id?: string | null
          numero?: string | null
          pdf_url?: string | null
          serie?: string | null
          status?: string
          updated_at?: string
          valor_total?: number
          venda_id?: string | null
          xml_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notas_fiscais_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notas_fiscais_venda_id_fkey"
            columns: ["venda_id"]
            isOneToOne: false
            referencedRelation: "vendas"
            referencedColumns: ["id"]
          },
        ]
      }
      ocorrencias_externas: {
        Row: {
          cliente_id: string | null
          created_at: string
          criado_por: string
          descricao: string
          factory_id: string
          foto_url: string | null
          id: string
          resolvida: boolean
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          created_at?: string
          criado_por: string
          descricao: string
          factory_id: string
          foto_url?: string | null
          id?: string
          resolvida?: boolean
          tipo: string
          updated_at?: string
        }
        Update: {
          cliente_id?: string | null
          created_at?: string
          criado_por?: string
          descricao?: string
          factory_id?: string
          foto_url?: string | null
          id?: string
          resolvida?: boolean
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ocorrencias_externas_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ocorrencias_externas_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_progress: {
        Row: {
          cliente_cadastrado: boolean
          created_at: string
          estoque_configurado: boolean
          factory_id: string
          id: string
          primeira_producao: boolean
          primeira_venda: boolean
          receita_configurada: boolean
          sabores_cadastrados: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cliente_cadastrado?: boolean
          created_at?: string
          estoque_configurado?: boolean
          factory_id: string
          id?: string
          primeira_producao?: boolean
          primeira_venda?: boolean
          receita_configurada?: boolean
          sabores_cadastrados?: boolean
          updated_at?: string
        }
        Update: {
          cliente_cadastrado?: boolean
          created_at?: string
          estoque_configurado?: boolean
          factory_id?: string
          id?: string
          primeira_producao?: boolean
          primeira_venda?: boolean
          receita_configurada?: boolean
          sabores_cadastrados?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_progress_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: true
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      pagamentos_contas: {
        Row: {
          conta_id: string
          created_at: string
          data_pagamento: string
          factory_id: string | null
          forma_pagamento: string
          id: string
          observacoes: string | null
          parcela_numero: number | null
          valor: number
        }
        ComputedFields: never
        Insert: {
          conta_id: string
          created_at?: string
          data_pagamento?: string
          factory_id?: string | null
          forma_pagamento?: string
          id?: string
          observacoes?: string | null
          parcela_numero?: number | null
          valor?: number
        }
        Update: {
          conta_id?: string
          created_at?: string
          data_pagamento?: string
          factory_id?: string | null
          forma_pagamento?: string
          id?: string
          observacoes?: string | null
          parcela_numero?: number | null
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "pagamentos_contas_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "contas_a_pagar"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pagamentos_contas_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      pedido_producao_itens: {
        Row: {
          factory_id: string | null
          id: string
          pedido_id: string
          quantidade: number
          sabor_id: string
          separado: boolean
        }
        ComputedFields: never
        Insert: {
          factory_id?: string | null
          id?: string
          pedido_id: string
          quantidade: number
          sabor_id: string
          separado?: boolean
        }
        Update: {
          factory_id?: string | null
          id?: string
          pedido_id?: string
          quantidade?: number
          sabor_id?: string
          separado?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "pedido_producao_itens_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pedido_producao_itens_pedido_id_fkey"
            columns: ["pedido_id"]
            isOneToOne: false
            referencedRelation: "pedidos_producao"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pedido_producao_itens_sabor_id_fkey"
            columns: ["sabor_id"]
            isOneToOne: false
            referencedRelation: "sabores"
            referencedColumns: ["id"]
          },
        ]
      }
      pedidos_producao: {
        Row: {
          cliente_id: string
          created_at: string
          data_entrega: string
          factory_id: string | null
          id: string
          observacoes: string | null
          operador: string
          status: Database["public"]["Enums"]["status_pedido_producao"]
          status_pagamento: string
          tipo_embalagem: string
          tipo_pedido: string
          updated_at: string
          venda_id: string | null
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          created_at?: string
          data_entrega: string
          factory_id?: string | null
          id?: string
          observacoes?: string | null
          operador?: string
          status?: Database["public"]["Enums"]["status_pedido_producao"]
          status_pagamento?: string
          tipo_embalagem?: string
          tipo_pedido?: string
          updated_at?: string
          venda_id?: string | null
        }
        Update: {
          cliente_id?: string
          created_at?: string
          data_entrega?: string
          factory_id?: string | null
          id?: string
          observacoes?: string | null
          operador?: string
          status?: Database["public"]["Enums"]["status_pedido_producao"]
          status_pagamento?: string
          tipo_embalagem?: string
          tipo_pedido?: string
          updated_at?: string
          venda_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pedidos_producao_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pedidos_producao_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pedidos_producao_venda_id_fkey"
            columns: ["venda_id"]
            isOneToOne: false
            referencedRelation: "vendas"
            referencedColumns: ["id"]
          },
        ]
      }
      pedidos_publicos: {
        Row: {
          bairro: string
          created_at: string
          endereco: string
          factory_id: string | null
          forma_pagamento: string
          id: string
          itens: NonNullable<Json>
          nome_cliente: string
          observacoes: string | null
          preco_unitario: number
          status: string
          telefone: string
          total_itens: number
          updated_at: string
          valor_total: number
        }
        ComputedFields: never
        Insert: {
          bairro: string
          created_at?: string
          endereco: string
          factory_id?: string | null
          forma_pagamento?: string
          id?: string
          itens?: NonNullable<Json>
          nome_cliente: string
          observacoes?: string | null
          preco_unitario?: number
          status?: string
          telefone: string
          total_itens?: number
          updated_at?: string
          valor_total?: number
        }
        Update: {
          bairro?: string
          created_at?: string
          endereco?: string
          factory_id?: string | null
          forma_pagamento?: string
          id?: string
          itens?: NonNullable<Json>
          nome_cliente?: string
          observacoes?: string | null
          preco_unitario?: number
          status?: string
          telefone?: string
          total_itens?: number
          updated_at?: string
          valor_total?: number
        }
        Relationships: [
          {
            foreignKeyName: "pedidos_publicos_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      plano_semanal_itens: {
        Row: {
          created_at: string
          dia_semana: number
          factory_id: string | null
          id: string
          plano_id: string
          quantidade: number
          sabor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dia_semana: number
          factory_id?: string | null
          id?: string
          plano_id: string
          quantidade?: number
          sabor_id: string
        }
        Update: {
          created_at?: string
          dia_semana?: number
          factory_id?: string | null
          id?: string
          plano_id?: string
          quantidade?: number
          sabor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "plano_semanal_itens_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plano_semanal_itens_plano_id_fkey"
            columns: ["plano_id"]
            isOneToOne: false
            referencedRelation: "planos_semanais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plano_semanal_itens_sabor_id_fkey"
            columns: ["sabor_id"]
            isOneToOne: false
            referencedRelation: "sabores"
            referencedColumns: ["id"]
          },
        ]
      }
      planos_semanais: {
        Row: {
          created_at: string
          factory_id: string | null
          id: string
          nome: string
          semana_inicio: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          factory_id?: string | null
          id?: string
          nome?: string
          semana_inicio: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          factory_id?: string | null
          id?: string
          nome?: string
          semana_inicio?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "planos_semanais_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      pontuacao_eventos: {
        Row: {
          auxiliar_user_id: string
          created_at: string
          descricao: string | null
          factory_id: string
          id: string
          pontos: number
          referencia_id: string | null
          referencia_tabela: string | null
          tipo: string
        }
        ComputedFields: never
        Insert: {
          auxiliar_user_id: string
          created_at?: string
          descricao?: string | null
          factory_id: string
          id?: string
          pontos?: number
          referencia_id?: string | null
          referencia_tabela?: string | null
          tipo: string
        }
        Update: {
          auxiliar_user_id?: string
          created_at?: string
          descricao?: string | null
          factory_id?: string
          id?: string
          pontos?: number
          referencia_id?: string | null
          referencia_tabela?: string | null
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "pontuacao_eventos_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      presenca_producao: {
        Row: {
          confirmado_por: string | null
          created_at: string
          data: string
          factory_id: string | null
          funcionario_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          confirmado_por?: string | null
          created_at?: string
          data?: string
          factory_id?: string | null
          funcionario_id: string
          id?: string
        }
        Update: {
          confirmado_por?: string | null
          created_at?: string
          data?: string
          factory_id?: string | null
          funcionario_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "presenca_producao_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "presenca_producao_funcionario_id_fkey"
            columns: ["funcionario_id"]
            isOneToOne: false
            referencedRelation: "funcionarios"
            referencedColumns: ["id"]
          },
        ]
      }
      producao_funcionarios: {
        Row: {
          factory_id: string | null
          funcionario_id: string
          id: string
          producao_id: string
          quantidade_produzida: number
        }
        ComputedFields: never
        Insert: {
          factory_id?: string | null
          funcionario_id: string
          id?: string
          producao_id: string
          quantidade_produzida?: number
        }
        Update: {
          factory_id?: string | null
          funcionario_id?: string
          id?: string
          producao_id?: string
          quantidade_produzida?: number
        }
        Relationships: [
          {
            foreignKeyName: "producao_funcionarios_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "producao_funcionarios_funcionario_id_fkey"
            columns: ["funcionario_id"]
            isOneToOne: false
            referencedRelation: "funcionarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "producao_funcionarios_producao_id_fkey"
            columns: ["producao_id"]
            isOneToOne: false
            referencedRelation: "producoes"
            referencedColumns: ["id"]
          },
        ]
      }
      producoes: {
        Row: {
          created_at: string
          factory_id: string | null
          id: string
          modo: Database["public"]["Enums"]["modo_producao"]
          observacoes: string | null
          operador: string
          quantidade_lotes: number
          quantidade_total: number
          sabor_id: string
          validade: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          factory_id?: string | null
          id?: string
          modo?: Database["public"]["Enums"]["modo_producao"]
          observacoes?: string | null
          operador?: string
          quantidade_lotes?: number
          quantidade_total: number
          sabor_id: string
          validade?: string | null
        }
        Update: {
          created_at?: string
          factory_id?: string | null
          id?: string
          modo?: Database["public"]["Enums"]["modo_producao"]
          observacoes?: string | null
          operador?: string
          quantidade_lotes?: number
          quantidade_total?: number
          sabor_id?: string
          validade?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "producoes_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "producoes_sabor_id_fkey"
            columns: ["sabor_id"]
            isOneToOne: false
            referencedRelation: "sabores"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          factory_id: string | null
          id: string
          must_change_password: boolean
          nome: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          factory_id?: string | null
          id: string
          must_change_password?: boolean
          nome?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          factory_id?: string | null
          id?: string
          must_change_password?: boolean
          nome?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      prospeccoes_externas: {
        Row: {
          cliente_convertido_id: string | null
          created_at: string
          criado_por: string
          endereco: string | null
          factory_id: string
          foto_fachada_url: string | null
          id: string
          nome: string
          observacoes: string | null
          potencial: string | null
          responsavel: string | null
          status: string
          telefone: string | null
          tipo: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cliente_convertido_id?: string | null
          created_at?: string
          criado_por: string
          endereco?: string | null
          factory_id: string
          foto_fachada_url?: string | null
          id?: string
          nome: string
          observacoes?: string | null
          potencial?: string | null
          responsavel?: string | null
          status?: string
          telefone?: string | null
          tipo?: string | null
          updated_at?: string
        }
        Update: {
          cliente_convertido_id?: string | null
          created_at?: string
          criado_por?: string
          endereco?: string | null
          factory_id?: string
          foto_fachada_url?: string | null
          id?: string
          nome?: string
          observacoes?: string | null
          potencial?: string | null
          responsavel?: string | null
          status?: string
          telefone?: string | null
          tipo?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "prospeccoes_externas_cliente_convertido_id_fkey"
            columns: ["cliente_convertido_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prospeccoes_externas_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      prospecto_visitas: {
        Row: {
          created_at: string
          data_visita: string
          factory_id: string | null
          feedback: string | null
          id: string
          operador: string
          produto_apresentado: string | null
          prospecto_id: string
          proxima_acao: string | null
          resultado: Database["public"]["Enums"]["status_prospecto"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_visita?: string
          factory_id?: string | null
          feedback?: string | null
          id?: string
          operador?: string
          produto_apresentado?: string | null
          prospecto_id: string
          proxima_acao?: string | null
          resultado: Database["public"]["Enums"]["status_prospecto"]
        }
        Update: {
          created_at?: string
          data_visita?: string
          factory_id?: string | null
          feedback?: string | null
          id?: string
          operador?: string
          produto_apresentado?: string | null
          prospecto_id?: string
          proxima_acao?: string | null
          resultado?: Database["public"]["Enums"]["status_prospecto"]
        }
        Relationships: [
          {
            foreignKeyName: "prospecto_visitas_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prospecto_visitas_prospecto_id_fkey"
            columns: ["prospecto_id"]
            isOneToOne: false
            referencedRelation: "prospectos"
            referencedColumns: ["id"]
          },
        ]
      }
      prospectos: {
        Row: {
          bairro: string | null
          contato_nome: string | null
          created_at: string
          endereco: string | null
          factory_id: string | null
          id: string
          latitude: number | null
          longitude: number | null
          nome: string
          observacoes_estrategicas: string | null
          operador: string
          perfil_publico: string | null
          prioridade: Database["public"]["Enums"]["prioridade_prospecto"]
          score: number
          script_abordagem: string | null
          status: Database["public"]["Enums"]["status_prospecto"]
          telefone: string | null
          tipo: Database["public"]["Enums"]["tipo_prospecto"]
          updated_at: string
          volume_potencial: string | null
        }
        ComputedFields: never
        Insert: {
          bairro?: string | null
          contato_nome?: string | null
          created_at?: string
          endereco?: string | null
          factory_id?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          nome: string
          observacoes_estrategicas?: string | null
          operador?: string
          perfil_publico?: string | null
          prioridade?: Database["public"]["Enums"]["prioridade_prospecto"]
          score?: number
          script_abordagem?: string | null
          status?: Database["public"]["Enums"]["status_prospecto"]
          telefone?: string | null
          tipo?: Database["public"]["Enums"]["tipo_prospecto"]
          updated_at?: string
          volume_potencial?: string | null
        }
        Update: {
          bairro?: string | null
          contato_nome?: string | null
          created_at?: string
          endereco?: string | null
          factory_id?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          nome?: string
          observacoes_estrategicas?: string | null
          operador?: string
          perfil_publico?: string | null
          prioridade?: Database["public"]["Enums"]["prioridade_prospecto"]
          score?: number
          script_abordagem?: string | null
          status?: Database["public"]["Enums"]["status_prospecto"]
          telefone?: string | null
          tipo?: Database["public"]["Enums"]["tipo_prospecto"]
          updated_at?: string
          volume_potencial?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "prospectos_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      rota_paradas: {
        Row: {
          cliente_id: string | null
          created_at: string
          factory_id: string
          id: string
          observacoes: string | null
          ordem: number
          quantidade_prevista: number | null
          rota_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          created_at?: string
          factory_id: string
          id?: string
          observacoes?: string | null
          ordem?: number
          quantidade_prevista?: number | null
          rota_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          cliente_id?: string | null
          created_at?: string
          factory_id?: string
          id?: string
          observacoes?: string | null
          ordem?: number
          quantidade_prevista?: number | null
          rota_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rota_paradas_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rota_paradas_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rota_paradas_rota_id_fkey"
            columns: ["rota_id"]
            isOneToOne: false
            referencedRelation: "rotas_externas"
            referencedColumns: ["id"]
          },
        ]
      }
      rotas_externas: {
        Row: {
          auxiliar_user_id: string
          created_at: string
          data: string
          factory_id: string
          finalizada_em: string | null
          id: string
          iniciada_em: string | null
          observacoes: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auxiliar_user_id: string
          created_at?: string
          data?: string
          factory_id: string
          finalizada_em?: string | null
          id?: string
          iniciada_em?: string | null
          observacoes?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          auxiliar_user_id?: string
          created_at?: string
          data?: string
          factory_id?: string
          finalizada_em?: string | null
          id?: string
          iniciada_em?: string | null
          observacoes?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rotas_externas_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      sabor_receita: {
        Row: {
          embalagem_id: string
          embalagens_por_lote: number
          factory_id: string | null
          gelos_por_lote: number
          id: string
          materia_prima_id: string
          quantidade_insumo_por_lote: number
          sabor_id: string
        }
        ComputedFields: never
        Insert: {
          embalagem_id: string
          embalagens_por_lote?: number
          factory_id?: string | null
          gelos_por_lote?: number
          id?: string
          materia_prima_id: string
          quantidade_insumo_por_lote?: number
          sabor_id: string
        }
        Update: {
          embalagem_id?: string
          embalagens_por_lote?: number
          factory_id?: string | null
          gelos_por_lote?: number
          id?: string
          materia_prima_id?: string
          quantidade_insumo_por_lote?: number
          sabor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sabor_receita_embalagem_id_fkey"
            columns: ["embalagem_id"]
            isOneToOne: false
            referencedRelation: "embalagens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sabor_receita_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sabor_receita_materia_prima_id_fkey"
            columns: ["materia_prima_id"]
            isOneToOne: false
            referencedRelation: "materias_primas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sabor_receita_sabor_id_fkey"
            columns: ["sabor_id"]
            isOneToOne: false
            referencedRelation: "sabores"
            referencedColumns: ["id"]
          },
        ]
      }
      sabores: {
        Row: {
          ativo: boolean
          created_at: string
          factory_id: string | null
          id: string
          imagem_url: string | null
          nome: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          factory_id?: string | null
          id?: string
          imagem_url?: string | null
          nome: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          factory_id?: string | null
          id?: string
          imagem_url?: string | null
          nome?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sabores_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          amount: number | null
          blocked_at: string | null
          created_at: string | null
          current_period_end: string | null
          current_period_start: string | null
          factory_id: string
          grace_until: string | null
          id: string
          paid_at: string | null
          plan_name: string
          status: string
          trial_start: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          blocked_at?: string | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          factory_id: string
          grace_until?: string | null
          id?: string
          paid_at?: string | null
          plan_name?: string
          status?: string
          trial_start?: string | null
          updated_at?: string | null
        }
        Update: {
          amount?: number | null
          blocked_at?: string | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          factory_id?: string
          grace_until?: string | null
          id?: string
          paid_at?: string | null
          plan_name?: string
          status?: string
          trial_start?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: true
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      support_messages: {
        Row: {
          created_at: string
          id: string
          message: string
          sender_id: string
          sender_name: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: string
          sender_id: string
          sender_name?: string
          ticket_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          sender_id?: string
          sender_name?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          category: string
          created_at: string
          factory_id: string | null
          id: string
          priority: string
          status: string
          subject: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          factory_id?: string | null
          id?: string
          priority?: string
          status?: string
          subject: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          factory_id?: string | null
          id?: string
          priority?: string
          status?: string
          subject?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_tickets_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          factory_id: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          factory_id?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          factory_id?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      user_sessions: {
        Row: {
          duration_minutes: number
          factory_id: string | null
          id: string
          last_seen_at: string
          started_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          duration_minutes?: number
          factory_id?: string | null
          id?: string
          last_seen_at?: string
          started_at?: string
          user_id: string
        }
        Update: {
          duration_minutes?: number
          factory_id?: string | null
          id?: string
          last_seen_at?: string
          started_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_sessions_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      venda_bebida_itens: {
        Row: {
          bebida_id: string | null
          created_at: string
          factory_id: string
          id: string
          nome: string
          preco_unitario: number
          quantidade: number
          subtotal: number
          tipo_venda: string
          updated_at: string
          venda_id: string
        }
        ComputedFields: never
        Insert: {
          bebida_id?: string | null
          created_at?: string
          factory_id: string
          id?: string
          nome: string
          preco_unitario?: number
          quantidade?: number
          subtotal?: number
          tipo_venda?: string
          updated_at?: string
          venda_id: string
        }
        Update: {
          bebida_id?: string | null
          created_at?: string
          factory_id?: string
          id?: string
          nome?: string
          preco_unitario?: number
          quantidade?: number
          subtotal?: number
          tipo_venda?: string
          updated_at?: string
          venda_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venda_bebida_itens_bebida_id_fkey"
            columns: ["bebida_id"]
            isOneToOne: false
            referencedRelation: "bebidas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venda_bebida_itens_venda_id_fkey"
            columns: ["venda_id"]
            isOneToOne: false
            referencedRelation: "vendas"
            referencedColumns: ["id"]
          },
        ]
      }
      venda_gelo_cubo_itens: {
        Row: {
          created_at: string
          factory_id: string | null
          id: string
          preco_unitario: number
          quantidade: number
          subtotal: number
          tamanho: string
          venda_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          factory_id?: string | null
          id?: string
          preco_unitario: number
          quantidade?: number
          subtotal: number
          tamanho: string
          venda_id: string
        }
        Update: {
          created_at?: string
          factory_id?: string | null
          id?: string
          preco_unitario?: number
          quantidade?: number
          subtotal?: number
          tamanho?: string
          venda_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venda_gelo_cubo_itens_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venda_gelo_cubo_itens_venda_id_fkey"
            columns: ["venda_id"]
            isOneToOne: false
            referencedRelation: "vendas"
            referencedColumns: ["id"]
          },
        ]
      }
      venda_itens: {
        Row: {
          factory_id: string | null
          id: string
          preco_unitario: number
          quantidade: number
          regra_preco_aplicada: string
          sabor_id: string
          subtotal: number
          venda_id: string
        }
        ComputedFields: never
        Insert: {
          factory_id?: string | null
          id?: string
          preco_unitario: number
          quantidade: number
          regra_preco_aplicada?: string
          sabor_id: string
          subtotal: number
          venda_id: string
        }
        Update: {
          factory_id?: string | null
          id?: string
          preco_unitario?: number
          quantidade?: number
          regra_preco_aplicada?: string
          sabor_id?: string
          subtotal?: number
          venda_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venda_itens_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venda_itens_sabor_id_fkey"
            columns: ["sabor_id"]
            isOneToOne: false
            referencedRelation: "sabores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venda_itens_venda_id_fkey"
            columns: ["venda_id"]
            isOneToOne: false
            referencedRelation: "vendas"
            referencedColumns: ["id"]
          },
        ]
      }
      venda_parcelas: {
        Row: {
          created_at: string
          data_pagamento: string | null
          factory_id: string | null
          id: string
          numero: number
          paga: boolean
          valor: number
          vencimento: string
          venda_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_pagamento?: string | null
          factory_id?: string | null
          id?: string
          numero: number
          paga?: boolean
          valor: number
          vencimento: string
          venda_id: string
        }
        Update: {
          created_at?: string
          data_pagamento?: string | null
          factory_id?: string | null
          id?: string
          numero?: number
          paga?: boolean
          valor?: number
          vencimento?: string
          venda_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venda_parcelas_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venda_parcelas_venda_id_fkey"
            columns: ["venda_id"]
            isOneToOne: false
            referencedRelation: "vendas"
            referencedColumns: ["id"]
          },
        ]
      }
      vendas: {
        Row: {
          cliente_id: string
          convertida_automaticamente: boolean
          created_at: string
          data_conversao: string | null
          data_vencimento: string | null
          entregue_em: string | null
          entregue_por: string | null
          enviado_producao: boolean
          factory_id: string | null
          forma_pagamento: string
          forma_pagamento_tipo: string
          frete_pago_por: string
          id: string
          numero_nf: string | null
          numero_pedido: number | null
          observacoes: string | null
          operador: string
          pagamento_confirmado_em: string | null
          pagamento_confirmado_por: string | null
          preco_unitario_usado: number | null
          sem_baixa_estoque: boolean
          status: Database["public"]["Enums"]["status_venda"]
          status_entrega: string
          total: number
          updated_at: string
          valor_especie: number
          valor_frete: number
          valor_original: number | null
          valor_pago: number
          valor_pix: number
        }
        ComputedFields: never
        Insert: {
          cliente_id: string
          convertida_automaticamente?: boolean
          created_at?: string
          data_conversao?: string | null
          data_vencimento?: string | null
          entregue_em?: string | null
          entregue_por?: string | null
          enviado_producao?: boolean
          factory_id?: string | null
          forma_pagamento?: string
          forma_pagamento_tipo?: string
          frete_pago_por?: string
          id?: string
          numero_nf?: string | null
          numero_pedido?: number | null
          observacoes?: string | null
          operador?: string
          pagamento_confirmado_em?: string | null
          pagamento_confirmado_por?: string | null
          preco_unitario_usado?: number | null
          sem_baixa_estoque?: boolean
          status?: Database["public"]["Enums"]["status_venda"]
          status_entrega?: string
          total?: number
          updated_at?: string
          valor_especie?: number
          valor_frete?: number
          valor_original?: number | null
          valor_pago?: number
          valor_pix?: number
        }
        Update: {
          cliente_id?: string
          convertida_automaticamente?: boolean
          created_at?: string
          data_conversao?: string | null
          data_vencimento?: string | null
          entregue_em?: string | null
          entregue_por?: string | null
          enviado_producao?: boolean
          factory_id?: string | null
          forma_pagamento?: string
          forma_pagamento_tipo?: string
          frete_pago_por?: string
          id?: string
          numero_nf?: string | null
          numero_pedido?: number | null
          observacoes?: string | null
          operador?: string
          pagamento_confirmado_em?: string | null
          pagamento_confirmado_por?: string | null
          preco_unitario_usado?: number | null
          sem_baixa_estoque?: boolean
          status?: Database["public"]["Enums"]["status_venda"]
          status_entrega?: string
          total?: number
          updated_at?: string
          valor_especie?: number
          valor_frete?: number
          valor_original?: number | null
          valor_pago?: number
          valor_pix?: number
        }
        Relationships: [
          {
            foreignKeyName: "vendas_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendas_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      vendas_excluidas: {
        Row: {
          cliente_id: string | null
          cliente_nome: string | null
          data_venda: string | null
          excluido_em: string
          excluido_por: string | null
          factory_id: string | null
          forma_pagamento: string | null
          id: string
          itens: NonNullable<Json>
          motivo: string | null
          numero_nf: string | null
          observacoes: string | null
          operador: string | null
          parcelas: Json | null
          status: string | null
          total: number
          valor_especie: number | null
          valor_pago: number | null
          valor_pix: number | null
          venda_id: string
        }
        ComputedFields: never
        Insert: {
          cliente_id?: string | null
          cliente_nome?: string | null
          data_venda?: string | null
          excluido_em?: string
          excluido_por?: string | null
          factory_id?: string | null
          forma_pagamento?: string | null
          id?: string
          itens?: NonNullable<Json>
          motivo?: string | null
          numero_nf?: string | null
          observacoes?: string | null
          operador?: string | null
          parcelas?: Json | null
          status?: string | null
          total?: number
          valor_especie?: number | null
          valor_pago?: number | null
          valor_pix?: number | null
          venda_id: string
        }
        Update: {
          cliente_id?: string | null
          cliente_nome?: string | null
          data_venda?: string | null
          excluido_em?: string
          excluido_por?: string | null
          factory_id?: string | null
          forma_pagamento?: string | null
          id?: string
          itens?: NonNullable<Json>
          motivo?: string | null
          numero_nf?: string | null
          observacoes?: string | null
          operador?: string | null
          parcelas?: Json | null
          status?: string | null
          total?: number
          valor_especie?: number | null
          valor_pago?: number | null
          valor_pix?: number | null
          venda_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendas_excluidas_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
        ]
      }
      video_aulas: {
        Row: {
          categoria: string
          created_at: string
          descricao: string | null
          factory_id: string | null
          id: string
          ordem: number
          titulo: string
          updated_at: string
          url_video: string
        }
        ComputedFields: never
        Insert: {
          categoria?: string
          created_at?: string
          descricao?: string | null
          factory_id?: string | null
          id?: string
          ordem?: number
          titulo: string
          updated_at?: string
          url_video: string
        }
        Update: {
          categoria?: string
          created_at?: string
          descricao?: string | null
          factory_id?: string | null
          id?: string
          ordem?: number
          titulo?: string
          updated_at?: string
          url_video?: string
        }
        Relationships: []
      }
      visitas_externas: {
        Row: {
          auxiliar_user_id: string
          checklist: NonNullable<Json>
          chegada_em: string
          cliente_id: string | null
          created_at: string
          factory_id: string
          foto_antes_url: string | null
          foto_depois_url: string | null
          id: string
          observacao_entrega: string | null
          observacao_inicial: string | null
          observacao_organizacao: string | null
          quantidade_entregue: number | null
          rota_parada_id: string | null
          saida_em: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auxiliar_user_id: string
          checklist?: NonNullable<Json>
          chegada_em?: string
          cliente_id?: string | null
          created_at?: string
          factory_id: string
          foto_antes_url?: string | null
          foto_depois_url?: string | null
          id?: string
          observacao_entrega?: string | null
          observacao_inicial?: string | null
          observacao_organizacao?: string | null
          quantidade_entregue?: number | null
          rota_parada_id?: string | null
          saida_em?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          auxiliar_user_id?: string
          checklist?: NonNullable<Json>
          chegada_em?: string
          cliente_id?: string | null
          created_at?: string
          factory_id?: string
          foto_antes_url?: string | null
          foto_depois_url?: string | null
          id?: string
          observacao_entrega?: string | null
          observacao_inicial?: string | null
          observacao_organizacao?: string | null
          quantidade_entregue?: number | null
          rota_parada_id?: string | null
          saida_em?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "visitas_externas_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "visitas_externas_factory_id_fkey"
            columns: ["factory_id"]
            isOneToOne: false
            referencedRelation: "factories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "visitas_externas_rota_parada_id_fkey"
            columns: ["rota_parada_id"]
            isOneToOne: false
            referencedRelation: "rota_paradas"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      ajustar_venda_item: {
        Args: {
          p_operador?: string
          p_preco_unitario?: number
          p_quantidade_nova: number
          p_regra?: string
          p_sabor_id: string
          p_venda_id: string
        }
        Returns: Json
      }
      calcular_comissao_pacote: {
        Args: { _quantidade: number; _recorrente: boolean }
        Returns: {
          faixa: string
          valor_base: number
          valor_final: number
        }[]
      }
      calcular_preco: {
        Args: { p_cliente_id: string; p_quantidade: number; p_sabor_id: string }
        Returns: number
      }
      cancelar_venda: {
        Args: { p_operador?: string; p_venda_id: string }
        Returns: Json
      }
      cliente_pertence_ao_vendedor: {
        Args: { _cliente_id: string; _user_id: string }
        Returns: boolean
      }
      confirmar_entrega_venda: {
        Args: {
          p_forma_pagamento?: string
          p_operador: string
          p_pago: boolean
          p_venda_id: string
        }
        Returns: Json
      }
      confirmar_recebimento_compra: {
        Args: {
          p_compra_id: string
          p_operador?: string
          p_quantidade_recebida: number
        }
        Returns: Json
      }
      get_user_factory_id: { Args: { _user_id: string }; Returns: string }
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      has_role:
        | {
            Args: {
              _role: Database["public"]["Enums"]["app_role"]
              _user_id: string
            }
            Returns: boolean
          }
        | {
            Args: {
              _role: Database["public"]["Enums"]["app_role"]
              _user_id: string
            }
            Returns: boolean
          }
      is_super_admin: { Args: { _user_id: string }; Returns: boolean }
      is_vendedor: { Args: { _user_id: string }; Returns: boolean }
      processar_conversoes_e_alertas_diarios: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      realizar_producao: {
        Args: {
          p_funcionarios: Json
          p_ignorar_estoque?: boolean
          p_modo: Database["public"]["Enums"]["modo_producao"]
          p_observacoes: string
          p_operador: string
          p_quantidade_lotes: number
          p_quantidade_total: number
          p_sabor_id: string
        }
        Returns: string
      }
      realizar_venda: {
        Args: {
          p_cliente_id: string
          p_ignorar_estoque?: boolean
          p_itens: Json
          p_observacoes: string
          p_operador: string
          p_parcelas?: Json
        }
        Returns: string
      }
      recalcular_saldo_devedor: {
        Args: { _cliente_id: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "producao"
        | "super_admin"
        | "factory_owner"
        | "vendedor"
        | "auxiliar_externo"
      modo_producao: "unidade" | "lote"
      prioridade_prospecto: "alta" | "media" | "baixa"
      status_cliente: "ativo" | "inativo"
      status_pedido_producao:
        | "aguardando_producao"
        | "em_producao"
        | "separado_para_entrega"
        | "retirado"
        | "enviado"
      status_prospecto:
        | "novo"
        | "visitado"
        | "interessado"
        | "pedido_fechado"
        | "retornar"
        | "sem_interesse"
      status_venda: "pendente" | "paga" | "cancelada"
      tipo_item_estoque: "materia_prima" | "gelo_pronto" | "embalagem"
      tipo_movimentacao: "entrada" | "saida"
      tipo_pagamento_funcionario: "diaria" | "fixo"
      tipo_prospecto:
        | "bar"
        | "tabacaria"
        | "distribuidora"
        | "casa_noturna"
        | "evento_buffet"
        | "restaurante_lounge"
        | "lanchonete"
        | "mercado"
        | "outro"
      unidade_medida: "g" | "kg"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "admin",
        "producao",
        "super_admin",
        "factory_owner",
        "vendedor",
        "auxiliar_externo",
      ],
      modo_producao: ["unidade", "lote"],
      prioridade_prospecto: ["alta", "media", "baixa"],
      status_cliente: ["ativo", "inativo"],
      status_pedido_producao: [
        "aguardando_producao",
        "em_producao",
        "separado_para_entrega",
        "retirado",
        "enviado",
      ],
      status_prospecto: [
        "novo",
        "visitado",
        "interessado",
        "pedido_fechado",
        "retornar",
        "sem_interesse",
      ],
      status_venda: ["pendente", "paga", "cancelada"],
      tipo_item_estoque: ["materia_prima", "gelo_pronto", "embalagem"],
      tipo_movimentacao: ["entrada", "saida"],
      tipo_pagamento_funcionario: ["diaria", "fixo"],
      tipo_prospecto: [
        "bar",
        "tabacaria",
        "distribuidora",
        "casa_noturna",
        "evento_buffet",
        "restaurante_lounge",
        "lanchonete",
        "mercado",
        "outro",
      ],
      unidade_medida: ["g", "kg"],
    },
  },
} as const
