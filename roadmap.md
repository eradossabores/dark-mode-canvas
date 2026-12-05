# Central de Inteligência Artificial

Requisitos: documento enviado em 26/11/2026. Preservar os módulos atuais e validar com consultas reais, sem alterar vendas de produção.

- [x] Ler o documento completo e identificar os módulos e relatórios existentes.
- [x] Definir organização das conversas e armazenamento do histórico — uma conversa única, salva na conta, acessível em outros aparelhos.
- [x] Mapear fontes de vendas, composição de produtos, recebimentos, saldo, DRE, compras, despesas, estoque, produção, metas, comissões, pedidos e clientes; preservar distinções entre indicadores.
- [x] Implementar integração segura com IA e ferramentas controladas, sem SQL arbitrário, histórico autorizado e isolamento por fábrica e usuário.
- [x] Disponibilizar faturamento, vendas, recebimentos datados, saldo, pedidos e comparação de períodos de igual duração.
- [x] Disponibilizar rankings por faturamento, pedidos, volume, ticket, crescimento e frequência, com períodos e quantidades personalizados.
- [x] Disponibilizar ociosidade com limites de dias/meses, frequência histórica, produtos, estoque, metas e comissões; informar quando o histórico é insuficiente.
- [x] Criar conversa única com contexto, processamento, interrupção, tabelas paginadas, gráficos e confirmação para limpar o histórico.
- [x] Integrar gravação WAV, transcrição em português, revisão do comando, leitura por áudio e interrupção; confirmar os serviços com fala real.
- [x] Integrar links permitidos e PDF/Excel com logomarca; manter consultas sem ferramentas de alteração financeira ou exclusão.
- [x] Testar cálculos, regressões, consultas reais, contexto, restauração do histórico, desktop/mobile e PDF; registrar limites da verificação abaixo.

## Verificação realizada

- Faturamento real de novembro até 26/11: 22 comandas, R$ 20.724,89, ticket R$ 942,04; confirmado por consulta independente.
- Continuidade após recarregar: Top 5 do mesmo mês e 36 clientes há mais de 60 dias sem comprar, com valores reais.
- Consultas reais adicionais concluídas: DRE, estoque, compras, contas a pagar, despesas, produção, metas e comissões; resultados vazios são explícitos.
- PDF real de clientes ociosos: logomarca conferida, gráfico e tabela em três páginas. Desktop e celular sem erro de execução ou transbordamento horizontal observado.
- Serviços de fala e transcrição responderam com sucesso, reconhecendo a resposta real em português. Botão de interrupção exercitado; microfone físico e WhatsApp em aparelho real não foram verificados.
- 30 testes novos de cálculos/consultas passam; os 40 testes anteriores também passaram. Verificação de funções e lint dos arquivos da central sem erros. Lint global possui problemas preexistentes fora deste escopo.
- Acesso e conversa temporários de teste removidos; nenhuma venda alterada.

## Limites desta versão (não confundir com implementação integral do documento)

- A central é administrativa, seguindo o acesso atual aos relatórios. A conta do solicitante usada na verificação não tem papel vinculado; seu acesso depende de atribuição por um administrador autorizado, sem concessão automática nesta tarefa.
- Nem toda análise avançada dos relatórios originais tem paridade completa: previsão de inadimplência, margem por produto, sazonalidade avançada, desempenho individual por vendedor e associação entre produtos não foram reproduzidos integralmente. A central deve explicar limites e indicar os relatórios originais, não inventar previsões.
- Recebimentos sem data comprovada não são atribuídos a um período. Metas inexistentes não são tratadas como atingidas. DRE sem custos lançados não comprova lucro real.
- Navegação prepara links; os filtros dependem do suporte de cada módulo. Fora o lançamento confirmado de vendas, a Central não altera cadastros ou finanças.
- Áudio é carregado por trechos e reproduzido em sequência; não é conversa de voz em tempo real. O microfone exige permissão do navegador.
- A Central só lança vendas de gelos saborizados após prévia e confirmação explícita; as demais ações continuam sendo somente consultas e navegação.

## Venda real pela Central — 05/12/2026

- [x] Confirmar a forma e a situação do pagamento: Pix, pendente.
- [x] Garantir que o comando digitado extraia cliente, sabores, quantidades e forma de pagamento, com prévia e confirmação; 34 testes e verificação de tipos passaram.
- [x] Impedir que uma nova comanda herde "ignorar estoque" de mensagens anteriores.
- [ ] Publicar o app — a solicitação de publicação foi recusada.
- [x] Preparar os dados oficiais da venda: Porão, 200 Maçã Verde, 200 Maracujá, R$ 1,95/un, total R$ 780,00, Pix pendente.
- [ ] Obter autorização para lançar sem baixa: o estoque real dos dois sabores está zerado.
- [ ] Lançar pela Central e conferir comanda, pagamento, itens, total e estoque — bloqueado pela autorização de estoque e pela indisponibilidade de créditos de IA; nenhuma venda foi criada.