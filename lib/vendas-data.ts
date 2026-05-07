// ─── Tipos ─────────────────────────────────────────────────────────────────

export type StatusVenda =
  | "pendente"
  | "aguardando_pagamento"
  | "pago"
  | "em_separacao"
  | "enviado"
  | "entregue"
  | "cancelado"
  | "reembolsado"

export type MetodoPagamento =
  | "pix"
  | "cartao_credito"
  | "cartao_debito"
  | "boleto"
  | "dinheiro"
  | "transferencia"

export interface ItemVenda {
  produtoId: string
  descricao: string
  sku: string
  quantidade: number
  precoUnitario: number
  desconto: number
}

export interface Venda {
  id: string
  numero: string
  cliente: string
  clienteEmail: string
  clienteTelefone: string
  status: StatusVenda
  metodoPagamento: MetodoPagamento
  itens: ItemVenda[]
  subtotal: number
  desconto: number
  frete: number
  total: number
  data: string        // ISO date string "YYYY-MM-DD"
  hora: string
  vendedor: string
  observacao?: string
  endereco: string
  rastreio?: string
}

// ─── Configurações ─────────────────────────────────────────────────────────

export const statusConfig: Record<StatusVenda, {
  label: string
  variant: "default" | "secondary" | "destructive" | "outline"
  cor: string
  corTexto: string
  proximosStatus: StatusVenda[]
}> = {
  pendente: {
    label: "Pendente",
    variant: "outline",
    cor: "bg-slate-100 dark:bg-slate-800",
    corTexto: "text-slate-600 dark:text-slate-400",
    proximosStatus: ["aguardando_pagamento", "cancelado"],
  },
  aguardando_pagamento: {
    label: "Aguard. Pagamento",
    variant: "secondary",
    cor: "bg-amber-100 dark:bg-amber-900/30",
    corTexto: "text-amber-700 dark:text-amber-400",
    proximosStatus: ["pago", "cancelado"],
  },
  pago: {
    label: "Pago",
    variant: "default",
    cor: "bg-emerald-100 dark:bg-emerald-900/30",
    corTexto: "text-emerald-700 dark:text-emerald-400",
    proximosStatus: ["em_separacao", "cancelado"],
  },
  em_separacao: {
    label: "Em Separação",
    variant: "secondary",
    cor: "bg-blue-100 dark:bg-blue-900/30",
    corTexto: "text-blue-700 dark:text-blue-400",
    proximosStatus: ["enviado"],
  },
  enviado: {
    label: "Enviado",
    variant: "secondary",
    cor: "bg-indigo-100 dark:bg-indigo-900/30",
    corTexto: "text-indigo-700 dark:text-indigo-400",
    proximosStatus: ["entregue"],
  },
  entregue: {
    label: "Entregue",
    variant: "default",
    cor: "bg-teal-100 dark:bg-teal-900/30",
    corTexto: "text-teal-700 dark:text-teal-400",
    proximosStatus: ["reembolsado"],
  },
  cancelado: {
    label: "Cancelado",
    variant: "destructive",
    cor: "bg-red-100 dark:bg-red-900/30",
    corTexto: "text-red-700 dark:text-red-400",
    proximosStatus: [],
  },
  reembolsado: {
    label: "Reembolsado",
    variant: "outline",
    cor: "bg-purple-100 dark:bg-purple-900/30",
    corTexto: "text-purple-700 dark:text-purple-400",
    proximosStatus: [],
  },
}

export const metodoPagamentoConfig: Record<MetodoPagamento, { label: string; sigla: string }> = {
  pix:             { label: "PIX",               sigla: "PIX" },
  cartao_credito:  { label: "Cartão de Crédito",  sigla: "C. Créd." },
  cartao_debito:   { label: "Cartão de Débito",   sigla: "C. Déb." },
  boleto:          { label: "Boleto Bancário",    sigla: "Boleto" },
  dinheiro:        { label: "Dinheiro",           sigla: "Dinh." },
  transferencia:   { label: "Transferência",      sigla: "TED/DOC" },
}

// ─── Mock de Vendas ──────────────────────────────────────────────────────────

export const vendasMock: Venda[] = [
  {
    id: "v001", numero: "VND-2025-0001",
    cliente: "Restaurante Sabor da Terra", clienteEmail: "compras@sabordaterra.com.br", clienteTelefone: "(11) 98200-1234",
    status: "entregue", metodoPagamento: "pix",
    itens: [
      { produtoId: "p001", descricao: "Insumo Industrial A", sku: "INS-001", quantidade: 50, precoUnitario: 38.50, desconto: 0 },
      { produtoId: "p003", descricao: "Embalagem Kraft 500ml", sku: "EMB-003", quantidade: 200, precoUnitario: 1.20, desconto: 5 },
    ],
    subtotal: 1925.00, desconto: 12.00, frete: 45.00, total: 1958.00,
    data: "2025-04-28", hora: "09:14",
    vendedor: "Carla Mendes",
    endereco: "Rua das Flores, 120 – São Paulo, SP",
    rastreio: "BR123456789BR",
    observacao: "Entrega no período da manhã, portaria lateral.",
  },
  {
    id: "v002", numero: "VND-2025-0002",
    cliente: "Supermercado BomPreço", clienteEmail: "pedidos@bompreco.com", clienteTelefone: "(21) 3344-5678",
    status: "enviado", metodoPagamento: "boleto",
    itens: [
      { produtoId: "p002", descricao: "Detergente Industrial 5L", sku: "LIM-002", quantidade: 30, precoUnitario: 22.90, desconto: 3 },
      { produtoId: "p005", descricao: "Luva Nitrílica M (caixa)", sku: "EPI-005", quantidade: 10, precoUnitario: 48.00, desconto: 0 },
    ],
    subtotal: 1147.00, desconto: 20.61, frete: 60.00, total: 1186.39,
    data: "2025-04-29", hora: "11:30",
    vendedor: "Ricardo Faria",
    endereco: "Av. Brasil, 880 – Rio de Janeiro, RJ",
    rastreio: "BR987654321BR",
  },
  {
    id: "v003", numero: "VND-2025-0003",
    cliente: "Padaria Trigo Dourado", clienteEmail: "admin@trigodourado.net", clienteTelefone: "(31) 99100-8800",
    status: "pago", metodoPagamento: "cartao_credito",
    itens: [
      { produtoId: "p004", descricao: "Farinha de Trigo 50kg", sku: "ALI-004", quantidade: 5, precoUnitario: 185.00, desconto: 5 },
      { produtoId: "p007", descricao: "Fermento Biológico 1kg", sku: "ALI-007", quantidade: 8, precoUnitario: 32.00, desconto: 0 },
    ],
    subtotal: 1181.25, desconto: 0, frete: 35.00, total: 1216.25,
    data: "2025-04-30", hora: "14:02",
    vendedor: "Fernanda Lima",
    endereco: "Rua Ouro Preto, 55 – Belo Horizonte, MG",
  },
  {
    id: "v004", numero: "VND-2025-0004",
    cliente: "Hotel Grand Palace", clienteEmail: "suprimentos@grandpalace.com", clienteTelefone: "(48) 3211-0099",
    status: "em_separacao", metodoPagamento: "transferencia",
    itens: [
      { produtoId: "p008", descricao: "Papel Toalha Rolo Industrial", sku: "HIG-008", quantidade: 100, precoUnitario: 6.80, desconto: 8 },
      { produtoId: "p009", descricao: "Sabonete Líquido 5L", sku: "HIG-009", quantidade: 20, precoUnitario: 34.00, desconto: 0 },
    ],
    subtotal: 1304.00, desconto: 54.40, frete: 80.00, total: 1329.60,
    data: "2025-05-01", hora: "08:55",
    vendedor: "Carla Mendes",
    endereco: "Av. Beira Mar, 1500 – Florianópolis, SC",
  },
  {
    id: "v005", numero: "VND-2025-0005",
    cliente: "Escola Municipal São José", clienteEmail: "secretaria@emsjose.edu.br", clienteTelefone: "(11) 2233-4455",
    status: "aguardando_pagamento", metodoPagamento: "boleto",
    itens: [
      { produtoId: "p010", descricao: "Caderno Universitário 10 Matérias", sku: "PAP-010", quantidade: 80, precoUnitario: 22.50, desconto: 10 },
      { produtoId: "p011", descricao: "Caneta Esferográfica (caixa c/50)", sku: "PAP-011", quantidade: 5, precoUnitario: 38.00, desconto: 0 },
    ],
    subtotal: 1810.00, desconto: 180.00, frete: 0, total: 1630.00,
    data: "2025-05-02", hora: "10:22",
    vendedor: "Ricardo Faria",
    endereco: "Rua dos Estudantes, 90 – São Paulo, SP",
    observacao: "Aguardando aprovação da verba municipal.",
  },
  {
    id: "v006", numero: "VND-2025-0006",
    cliente: "Farmácia Saúde & Vida", clienteEmail: "compras@saudevida.farm", clienteTelefone: "(41) 99988-7766",
    status: "cancelado", metodoPagamento: "cartao_credito",
    itens: [
      { produtoId: "p012", descricao: "Álcool 70% 1L (fardo c/12)", sku: "HIG-012", quantidade: 4, precoUnitario: 96.00, desconto: 0 },
    ],
    subtotal: 384.00, desconto: 0, frete: 25.00, total: 409.00,
    data: "2025-05-02", hora: "16:10",
    vendedor: "Fernanda Lima",
    endereco: "Rua XV de Novembro, 300 – Curitiba, PR",
    observacao: "Cliente cancelou por falta de estoque informada.",
  },
  {
    id: "v007", numero: "VND-2025-0007",
    cliente: "Condomínio Residencial Vila Nova", clienteEmail: "adm@vilanovalares.com", clienteTelefone: "(19) 3456-7890",
    status: "pendente", metodoPagamento: "pix",
    itens: [
      { produtoId: "p013", descricao: "Cloro Granulado 10kg", sku: "QUI-013", quantidade: 6, precoUnitario: 78.00, desconto: 5 },
      { produtoId: "p014", descricao: "Algicida Manutenção 1L", sku: "QUI-014", quantidade: 10, precoUnitario: 28.50, desconto: 0 },
    ],
    subtotal: 753.50, desconto: 23.40, frete: 30.00, total: 760.10,
    data: "2025-05-03", hora: "09:00",
    vendedor: "Carla Mendes",
    endereco: "Rua das Acácias, 45 – Campinas, SP",
  },
  {
    id: "v008", numero: "VND-2025-0008",
    cliente: "Clínica Bem-Estar", clienteEmail: "financeiro@clinicabemestar.med", clienteTelefone: "(85) 3200-5544",
    status: "entregue", metodoPagamento: "cartao_debito",
    itens: [
      { produtoId: "p015", descricao: "Máscara Cirúrgica (caixa c/50)", sku: "EPI-015", quantidade: 20, precoUnitario: 22.00, desconto: 0 },
      { produtoId: "p005", descricao: "Luva Nitrílica P (caixa)", sku: "EPI-005", quantidade: 15, precoUnitario: 48.00, desconto: 5 },
    ],
    subtotal: 1124.00, desconto: 36.00, frete: 0, total: 1088.00,
    data: "2025-05-03", hora: "14:48",
    vendedor: "Ricardo Faria",
    endereco: "Av. Santos Dumont, 1200 – Fortaleza, CE",
    rastreio: "BR112233445BR",
  },
  {
    id: "v009", numero: "VND-2025-0009",
    cliente: "Metalúrgica Ferromax", clienteEmail: "compras@ferromax.ind.br", clienteTelefone: "(11) 4455-6677",
    status: "reembolsado", metodoPagamento: "transferencia",
    itens: [
      { produtoId: "p016", descricao: "Óleo Lubrificante Industrial 20L", sku: "IND-016", quantidade: 3, precoUnitario: 245.00, desconto: 10 },
    ],
    subtotal: 735.00, desconto: 73.50, frete: 55.00, total: 716.50,
    data: "2025-05-04", hora: "10:05",
    vendedor: "Fernanda Lima",
    endereco: "Rua Industrial, 800 – Santo André, SP",
    observacao: "Produto chegou avariado. Reembolso processado.",
  },
  {
    id: "v010", numero: "VND-2025-0010",
    cliente: "Lanchonete Rápido & Gostoso", clienteEmail: "dono@rapidogostoso.com", clienteTelefone: "(71) 99000-1122",
    status: "pago", metodoPagamento: "dinheiro",
    itens: [
      { produtoId: "p017", descricao: "Copo Descartável 500ml (pacote)", sku: "EMB-017", quantidade: 30, precoUnitario: 12.00, desconto: 0 },
      { produtoId: "p018", descricao: "Guardanapo 30x30 (pacote c/100)", sku: "EMB-018", quantidade: 20, precoUnitario: 8.50, desconto: 0 },
    ],
    subtotal: 530.00, desconto: 0, frete: 20.00, total: 550.00,
    data: "2025-05-05", hora: "08:30",
    vendedor: "Carla Mendes",
    endereco: "Rua da Bahia, 550 – Salvador, BA",
  },
  {
    id: "v011", numero: "VND-2025-0011",
    cliente: "Academia FitLife", clienteEmail: "estoque@fitlife.fit", clienteTelefone: "(51) 99333-2211",
    status: "em_separacao", metodoPagamento: "pix",
    itens: [
      { produtoId: "p019", descricao: "Whey Protein 1kg", sku: "NUT-019", quantidade: 10, precoUnitario: 120.00, desconto: 8 },
      { produtoId: "p020", descricao: "Creatina 300g", sku: "NUT-020", quantidade: 8, precoUnitario: 85.00, desconto: 0 },
    ],
    subtotal: 1880.00, desconto: 96.00, frete: 0, total: 1784.00,
    data: "2025-05-05", hora: "11:18",
    vendedor: "Ricardo Faria",
    endereco: "Av. Ipiranga, 640 – Porto Alegre, RS",
  },
  {
    id: "v012", numero: "VND-2025-0012",
    cliente: "Escritório Contábil Souza & Lima", clienteEmail: "admin@souzalima.cnt", clienteTelefone: "(11) 3344-9988",
    status: "enviado", metodoPagamento: "cartao_credito",
    itens: [
      { produtoId: "p021", descricao: "Resma de Papel A4 500fls", sku: "PAP-021", quantidade: 20, precoUnitario: 28.00, desconto: 5 },
      { produtoId: "p022", descricao: "Toner HP 85A", sku: "INF-022", quantidade: 4, precoUnitario: 185.00, desconto: 0 },
    ],
    subtotal: 1270.00, desconto: 28.00, frete: 15.00, total: 1257.00,
    data: "2025-05-06", hora: "09:45",
    vendedor: "Fernanda Lima",
    endereco: "Rua Augusta, 2300 – São Paulo, SP",
    rastreio: "BR556677889BR",
  },
  {
    id: "v013", numero: "VND-2025-0013",
    cliente: "Confeitaria Doce Arte", clienteEmail: "pedidos@docearte.com", clienteTelefone: "(16) 99700-4433",
    status: "entregue", metodoPagamento: "pix",
    itens: [
      { produtoId: "p023", descricao: "Chocolate em Pó 1kg", sku: "ALI-023", quantidade: 12, precoUnitario: 35.00, desconto: 0 },
      { produtoId: "p024", descricao: "Baunilha Pura 100ml", sku: "ALI-024", quantidade: 5, precoUnitario: 42.00, desconto: 0 },
    ],
    subtotal: 630.00, desconto: 0, frete: 18.00, total: 648.00,
    data: "2025-05-06", hora: "13:20",
    vendedor: "Carla Mendes",
    endereco: "Rua das Rosas, 77 – Ribeirão Preto, SP",
  },
  {
    id: "v014", numero: "VND-2025-0014",
    cliente: "Posto de Combustível Speed", clienteEmail: "financeiro@postoSpeed.com", clienteTelefone: "(61) 3322-8811",
    status: "aguardando_pagamento", metodoPagamento: "boleto",
    itens: [
      { produtoId: "p025", descricao: "Papel A4 Térmico (rolo)", sku: "PAP-025", quantidade: 50, precoUnitario: 8.50, desconto: 0 },
      { produtoId: "p002", descricao: "Detergente Industrial 5L", sku: "LIM-002", quantidade: 12, precoUnitario: 22.90, desconto: 0 },
    ],
    subtotal: 699.80, desconto: 0, frete: 40.00, total: 739.80,
    data: "2025-05-07", hora: "08:00",
    vendedor: "Ricardo Faria",
    endereco: "Setor Comercial Sul, Bloco C – Brasília, DF",
  },
  {
    id: "v015", numero: "VND-2025-0015",
    cliente: "Universidade Particular Alfa", clienteEmail: "almoxarifado@unialfa.edu.br", clienteTelefone: "(11) 4500-2200",
    status: "pago", metodoPagamento: "transferencia",
    itens: [
      { produtoId: "p026", descricao: "Mesa Dobrável 1,80m", sku: "MOB-026", quantidade: 10, precoUnitario: 320.00, desconto: 15 },
      { produtoId: "p027", descricao: "Cadeira Empilhável", sku: "MOB-027", quantidade: 40, precoUnitario: 145.00, desconto: 10 },
    ],
    subtotal: 9000.00, desconto: 1020.00, frete: 250.00, total: 8230.00,
    data: "2025-05-07", hora: "10:30",
    vendedor: "Fernanda Lima",
    endereco: "Av. Universitária, 500 – Osasco, SP",
    observacao: "Entrega parcelada em 2 cargas.",
  },
]

// ─── KPIs ─────────────────────────────────────────────────────────────────────

export function calcularKpisVendas(vendas: Venda[]) {
  const hoje = new Date().toISOString().slice(0, 10)
  const totalVendas       = vendas.length
  const totalFaturado     = vendas.filter(v => !["cancelado","reembolsado"].includes(v.status)).reduce((s, v) => s + v.total, 0)
  const totalHoje         = vendas.filter(v => v.data === hoje && !["cancelado","reembolsado"].includes(v.status)).reduce((s, v) => s + v.total, 0)
  const vendasHoje        = vendas.filter(v => v.data === hoje).length
  const ticketMedio       = totalVendas > 0 ? totalFaturado / totalVendas : 0
  const pendentes         = vendas.filter(v => ["pendente","aguardando_pagamento"].includes(v.status)).length
  const canceladas        = vendas.filter(v => v.status === "cancelado").length
  const entregues         = vendas.filter(v => v.status === "entregue").length
  return { totalVendas, totalFaturado, totalHoje, vendasHoje, ticketMedio, pendentes, canceladas, entregues }
}

export const vendedores   = [...new Set(vendasMock.map(v => v.vendedor))]
export const todosStatus  = Object.keys(statusConfig) as StatusVenda[]
export const todosMetodos = Object.keys(metodoPagamentoConfig) as MetodoPagamento[]
