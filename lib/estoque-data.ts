export type StatusEstoque = "normal" | "baixo" | "critico" | "sem_estoque" | "excesso"

export type TipoMovimentacao = "entrada" | "saida" | "ajuste" | "transferencia"

export interface ItemEstoque {
  id: string
  sku: string
  nome: string
  categoria: string
  localizacao: string
  quantidade: number
  estoqueMinimo: number
  estoqueMaximo: number
  unidade: string
  fornecedor: string
  ultimaMovimentacao: string
  status: StatusEstoque
}

export interface Movimentacao {
  id: string
  itemId: string
  tipo: TipoMovimentacao
  quantidade: number
  quantidadeAnterior: number
  quantidadeNova: number
  responsavel: string
  data: string
  observacao: string
  localizacaoOrigem?: string
  localizacaoDestino?: string
}

export const statusEstoqueConfig: Record<StatusEstoque, {
  label: string
  variant: "default" | "secondary" | "destructive" | "outline"
  className: string
}> = {
  normal:      { label: "Normal",       variant: "default",     className: "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800" },
  baixo:       { label: "Baixo",        variant: "outline",     className: "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800" },
  critico:     { label: "Crítico",      variant: "destructive", className: "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800" },
  sem_estoque: { label: "Sem Estoque",  variant: "destructive", className: "bg-gray-100 text-gray-600 border-gray-200 dark:bg-gray-900/30 dark:text-gray-400 dark:border-gray-800" },
  excesso:     { label: "Excesso",      variant: "secondary",   className: "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800" },
}

export const tipoMovConfig: Record<TipoMovimentacao, {
  label: string
  className: string
  sinal: "+" | "-" | "~" | "⇄"
}> = {
  entrada:      { label: "Entrada",      className: "text-emerald-600 dark:text-emerald-400", sinal: "+" },
  saida:        { label: "Saída",        className: "text-red-600 dark:text-red-400",         sinal: "-" },
  ajuste:       { label: "Ajuste",       className: "text-amber-600 dark:text-amber-400",     sinal: "~" },
  transferencia:{ label: "Transferência",className: "text-blue-600 dark:text-blue-400",       sinal: "⇄" },
}

export const categorias = [
  "Eletrônicos", "Periféricos", "Componentes", "Infraestrutura",
  "Acessórios", "Consumíveis", "Papelaria", "Mobiliário",
]

export const localizacoes = [
  "A-01", "A-02", "A-03",
  "B-01", "B-02", "B-03",
  "C-01", "C-02",
  "D-01", "D-02",
  "Expedição", "Recebimento",
]

export const estoquesMock: ItemEstoque[] = [
  {
    id: "EST001", sku: "EL-NB-001", nome: "Notebook Dell Inspiron 15", categoria: "Eletrônicos",
    localizacao: "A-01", quantidade: 3, estoqueMinimo: 5, estoqueMaximo: 30,
    unidade: "un", fornecedor: "Dell Brasil", ultimaMovimentacao: "2025-05-05", status: "critico",
  },
  {
    id: "EST002", sku: "EL-MON-002", nome: "Monitor LG UltraWide 34\"", categoria: "Eletrônicos",
    localizacao: "A-02", quantidade: 0, estoqueMinimo: 3, estoqueMaximo: 20,
    unidade: "un", fornecedor: "LG Electronics", ultimaMovimentacao: "2025-05-01", status: "sem_estoque",
  },
  {
    id: "EST003", sku: "PER-TEC-003", nome: "Teclado Mecânico Logitech G Pro", categoria: "Periféricos",
    localizacao: "B-01", quantidade: 18, estoqueMinimo: 10, estoqueMaximo: 50,
    unidade: "un", fornecedor: "Logitech", ultimaMovimentacao: "2025-05-04", status: "normal",
  },
  {
    id: "EST004", sku: "PER-MOU-004", nome: "Mouse Sem Fio MX Master 3", categoria: "Periféricos",
    localizacao: "B-01", quantidade: 7, estoqueMinimo: 8, estoqueMaximo: 40,
    unidade: "un", fornecedor: "Logitech", ultimaMovimentacao: "2025-05-03", status: "baixo",
  },
  {
    id: "EST005", sku: "COM-SSD-005", nome: "SSD NVMe Samsung 1TB", categoria: "Componentes",
    localizacao: "B-02", quantidade: 45, estoqueMinimo: 10, estoqueMaximo: 40,
    unidade: "un", fornecedor: "Samsung", ultimaMovimentacao: "2025-05-02", status: "excesso",
  },
  {
    id: "EST006", sku: "COM-RAM-006", nome: "Memória RAM DDR5 16GB Kingston", categoria: "Componentes",
    localizacao: "B-02", quantidade: 22, estoqueMinimo: 15, estoqueMaximo: 60,
    unidade: "un", fornecedor: "Kingston", ultimaMovimentacao: "2025-05-05", status: "normal",
  },
  {
    id: "EST007", sku: "INF-SWI-007", nome: "Switch Gerenciável 24 portas Cisco", categoria: "Infraestrutura",
    localizacao: "C-01", quantidade: 2, estoqueMinimo: 3, estoqueMaximo: 15,
    unidade: "un", fornecedor: "Cisco Systems", ultimaMovimentacao: "2025-04-28", status: "critico",
  },
  {
    id: "EST008", sku: "INF-CAB-008", nome: "Cabo de Rede Cat6 (rolo 305m)", categoria: "Infraestrutura",
    localizacao: "C-01", quantidade: 12, estoqueMinimo: 5, estoqueMaximo: 25,
    unidade: "rl", fornecedor: "Furukawa", ultimaMovimentacao: "2025-05-01", status: "normal",
  },
  {
    id: "EST009", sku: "ACS-HUB-009", nome: "Hub USB-C 7 em 1 Anker", categoria: "Acessórios",
    localizacao: "B-03", quantidade: 4, estoqueMinimo: 5, estoqueMaximo: 30,
    unidade: "un", fornecedor: "Anker", ultimaMovimentacao: "2025-05-03", status: "baixo",
  },
  {
    id: "EST010", sku: "ACS-WEB-010", nome: "Webcam Full HD Logitech C920", categoria: "Acessórios",
    localizacao: "B-03", quantidade: 9, estoqueMinimo: 6, estoqueMaximo: 30,
    unidade: "un", fornecedor: "Logitech", ultimaMovimentacao: "2025-04-30", status: "normal",
  },
  {
    id: "EST011", sku: "CON-TIN-011", nome: "Tinta Impressora HP 664 Preta", categoria: "Consumíveis",
    localizacao: "D-01", quantidade: 0, estoqueMinimo: 10, estoqueMaximo: 60,
    unidade: "un", fornecedor: "HP Brasil", ultimaMovimentacao: "2025-04-25", status: "sem_estoque",
  },
  {
    id: "EST012", sku: "CON-PAP-012", nome: "Papel A4 75g Chamex (resma)", categoria: "Papelaria",
    localizacao: "D-01", quantidade: 150, estoqueMinimo: 50, estoqueMaximo: 200,
    unidade: "rs", fornecedor: "International Paper", ultimaMovimentacao: "2025-05-05", status: "normal",
  },
  {
    id: "EST013", sku: "MOB-CAD-013", nome: "Cadeira Ergonômica Presidente", categoria: "Mobiliário",
    localizacao: "D-02", quantidade: 1, estoqueMinimo: 2, estoqueMaximo: 10,
    unidade: "un", fornecedor: "Frisokar", ultimaMovimentacao: "2025-04-15", status: "critico",
  },
  {
    id: "EST014", sku: "EL-IMP-014", nome: "Impressora Multifuncional HP LaserJet", categoria: "Eletrônicos",
    localizacao: "A-03", quantidade: 6, estoqueMinimo: 3, estoqueMaximo: 15,
    unidade: "un", fornecedor: "HP Brasil", ultimaMovimentacao: "2025-04-20", status: "normal",
  },
  {
    id: "EST015", sku: "COM-CPU-015", nome: "Processador Intel Core i7-13700K", categoria: "Componentes",
    localizacao: "B-02", quantidade: 8, estoqueMinimo: 5, estoqueMaximo: 20,
    unidade: "un", fornecedor: "Intel", ultimaMovimentacao: "2025-05-04", status: "normal",
  },
  {
    id: "EST016", sku: "PER-FNS-016", nome: "Fone de Ouvido Sony WH-1000XM5", categoria: "Periféricos",
    localizacao: "A-02", quantidade: 11, estoqueMinimo: 5, estoqueMaximo: 25,
    unidade: "un", fornecedor: "Sony Brasil", ultimaMovimentacao: "2025-05-02", status: "normal",
  },
  {
    id: "EST017", sku: "INF-NAS-017", nome: "NAS Synology DS923+", categoria: "Infraestrutura",
    localizacao: "C-02", quantidade: 3, estoqueMinimo: 2, estoqueMaximo: 10,
    unidade: "un", fornecedor: "Synology", ultimaMovimentacao: "2025-04-22", status: "normal",
  },
  {
    id: "EST018", sku: "CON-BAT-018", nome: "Bateria Nobreak APC 12V 7Ah", categoria: "Consumíveis",
    localizacao: "D-01", quantidade: 2, estoqueMinimo: 5, estoqueMaximo: 30,
    unidade: "un", fornecedor: "APC", ultimaMovimentacao: "2025-04-10", status: "critico",
  },
]

export const movimentacoesMock: Movimentacao[] = [
  {
    id: "M001", itemId: "EST003", tipo: "entrada", quantidade: 10,
    quantidadeAnterior: 8, quantidadeNova: 18,
    responsavel: "Carlos Silva", data: "2025-05-04 14:32",
    observacao: "Compra PO-2025-0412", localizacaoDestino: "B-01",
  },
  {
    id: "M002", itemId: "EST004", tipo: "saida", quantidade: 3,
    quantidadeAnterior: 10, quantidadeNova: 7,
    responsavel: "Ana Ferreira", data: "2025-05-03 09:15",
    observacao: "Retirada para equipe de suporte",
  },
  {
    id: "M003", itemId: "EST001", tipo: "saida", quantidade: 2,
    quantidadeAnterior: 5, quantidadeNova: 3,
    responsavel: "João Mendes", data: "2025-05-05 11:00",
    observacao: "Venda direta #VD-0598",
  },
  {
    id: "M004", itemId: "EST005", tipo: "entrada", quantidade: 20,
    quantidadeAnterior: 25, quantidadeNova: 45,
    responsavel: "Carlos Silva", data: "2025-05-02 16:45",
    observacao: "Compra PO-2025-0398",
  },
  {
    id: "M005", itemId: "EST006", tipo: "transferencia", quantidade: 5,
    quantidadeAnterior: 22, quantidadeNova: 22,
    responsavel: "Mariana Costa", data: "2025-05-05 08:20",
    observacao: "Transferência entre depósitos",
    localizacaoOrigem: "B-03", localizacaoDestino: "B-02",
  },
  {
    id: "M006", itemId: "EST012", tipo: "entrada", quantidade: 50,
    quantidadeAnterior: 100, quantidadeNova: 150,
    responsavel: "Carlos Silva", data: "2025-05-05 13:10",
    observacao: "Reposição mensal",
  },
  {
    id: "M007", itemId: "EST009", tipo: "ajuste", quantidade: 1,
    quantidadeAnterior: 5, quantidadeNova: 4,
    responsavel: "Ana Ferreira", data: "2025-05-03 15:30",
    observacao: "Ajuste por inventário — unidade danificada",
  },
  {
    id: "M008", itemId: "EST002", tipo: "saida", quantidade: 4,
    quantidadeAnterior: 4, quantidadeNova: 0,
    responsavel: "João Mendes", data: "2025-05-01 10:00",
    observacao: "Montagem sala de reuniões",
  },
  {
    id: "M009", itemId: "EST007", tipo: "saida", quantidade: 1,
    quantidadeAnterior: 3, quantidadeNova: 2,
    responsavel: "Mariana Costa", data: "2025-04-28 17:00",
    observacao: "Instalação filial SP",
  },
  {
    id: "M010", itemId: "EST018", tipo: "saida", quantidade: 3,
    quantidadeAnterior: 5, quantidadeNova: 2,
    responsavel: "Ana Ferreira", data: "2025-04-10 09:00",
    observacao: "Substituição preventiva",
  },
  {
    id: "M011", itemId: "EST015", tipo: "entrada", quantidade: 3,
    quantidadeAnterior: 5, quantidadeNova: 8,
    responsavel: "Carlos Silva", data: "2025-05-04 14:00",
    observacao: "Compra PO-2025-0415",
  },
  {
    id: "M012", itemId: "EST016", tipo: "ajuste", quantidade: 2,
    quantidadeAnterior: 9, quantidadeNova: 11,
    responsavel: "Mariana Costa", data: "2025-05-02 11:30",
    observacao: "Correção de inventário",
  },
]
