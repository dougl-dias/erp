'use client'

import * as React from 'react'
import {
  Search,
  Filter,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  PackagePlus,
  PackageMinus,
  SlidersHorizontal,
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  X,
  Warehouse,
  AlertTriangle,
  PackageOpen,
  TrendingUp,
  History,
  MapPin
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Progress } from '@/components/ui/progress'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import {
  estoquesMock,
  movimentacoesMock,
  statusEstoqueConfig,
  tipoMovConfig,
  categorias,
  localizacoes,
  type ItemEstoque,
  type StatusEstoque,
  type TipoMovimentacao
} from '@/lib/estoque-data'

// ─── Tipos ───────────────────────────────────────────────────────────────────

type SortKey = 'sku' | 'nome' | 'categoria' | 'localizacao' | 'quantidade' | 'status'
type SortDir = 'asc' | 'desc'
type ModalTipo = TipoMovimentacao | null

interface FormularioAcao {
  quantidade: string
  observacao: string
  localizacaoOrigem: string
  localizacaoDestino: string
}

const FORM_INICIAL: FormularioAcao = {
  quantidade: '',
  observacao: '',
  localizacaoOrigem: '',
  localizacaoDestino: ''
}

const PAGE_SIZE_OPTIONS = [10, 20, 50]

// ─── Helpers ─────────────────────────────────────────────────────────────────

function porcentagemEstoque(item: ItemEstoque) {
  if (item.estoqueMaximo === 0) return 0
  return Math.min(100, Math.round((item.quantidade / item.estoqueMaximo) * 100))
}

// ─── Sub-componentes ─────────────────────────────────────────────────────────

function KpiCard({
  label,
  valor,
  sub,
  icon: Icon,
  destaque
}: {
  label: string
  valor: string | number
  sub?: string
  icon: React.ComponentType<{ className?: string }>
  destaque?: 'warning' | 'danger' | 'info'
}) {
  const destaqueClass =
    {
      warning: 'text-amber-600 dark:text-amber-400',
      danger: 'text-red-600 dark:text-red-400',
      info: 'text-blue-600 dark:text-blue-400'
    }[destaque ?? 'info'] ?? 'text-primary'

  return (
    <Card>
      <CardHeader className='flex flex-row items-center justify-between'>
        <CardTitle className='text-sm font-medium text-muted-foreground'>{label}</CardTitle>
        <span
          className={cn(
            'flex items-center justify-center rounded-md p-1.5',
            destaque ? `${destaqueClass} bg-current/10` : 'text-primary bg-primary/10'
          )}
        >
          <Icon className={cn('size-4', destaqueClass)} />
        </span>
      </CardHeader>
      <CardContent>
        <p className={cn('text-2xl font-bold tracking-tight', destaque && destaqueClass)}>{valor}</p>
        {sub && <p className='text-xs text-muted-foreground mt-1'>{sub}</p>}
      </CardContent>
    </Card>
  )
}

function SortIcon({ col, sortKey, sortDir }: { col: SortKey; sortKey: SortKey; sortDir: SortDir }) {
  if (sortKey !== col) return <ArrowUpDown className='size-3.5 text-muted-foreground/50' />
  return sortDir === 'asc' ? (
    <ArrowUp className='size-3.5 text-primary' />
  ) : (
    <ArrowDown className='size-3.5 text-primary' />
  )
}

// ─── Modal de Ação ───────────────────────────────────────────────────────────

function ModalAcao({ tipo, item, onClose }: { tipo: ModalTipo; item: ItemEstoque | null; onClose: () => void }) {
  const [form, setForm] = React.useState<FormularioAcao>(FORM_INICIAL)
  const [sucesso, setSucesso] = React.useState(false)

  React.useEffect(() => {
    setForm({ ...FORM_INICIAL, localizacaoOrigem: item?.localizacao ?? '' })
    setSucesso(false)
  }, [tipo, item])

  if (!tipo || !item) return null

  const config = tipoMovConfig[tipo]
  const qtd = parseInt(form.quantidade) || 0

  function previewQuantidade() {
    if (tipo === 'entrada') return item!.quantidade + qtd
    if (tipo === 'saida') return item!.quantidade - qtd
    if (tipo === 'ajuste') return qtd
    return item!.quantidade // transferencia não muda
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSucesso(true)
    setTimeout(() => {
      setSucesso(false)
      onClose()
    }, 1400)
  }

  const titulos: Record<TipoMovimentacao, string> = {
    entrada: 'Entrada de Estoque',
    saida: 'Saída de Estoque',
    ajuste: 'Ajuste de Estoque',
    transferencia: 'Transferência de Estoque'
  }

  const descricoes: Record<TipoMovimentacao, string> = {
    entrada: 'Registre a entrada de itens no estoque.',
    saida: 'Registre a saída de itens do estoque.',
    ajuste: 'Corrija a quantidade atual para o valor real contado.',
    transferencia: 'Mova itens entre localizações dentro do armazém.'
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className='sm:max-w-md'>
        <DialogHeader>
          <DialogTitle className='flex items-center gap-2'>
            {tipo === 'entrada' && <PackagePlus className='size-5 text-emerald-500' />}
            {tipo === 'saida' && <PackageMinus className='size-5 text-red-500' />}
            {tipo === 'ajuste' && <SlidersHorizontal className='size-5 text-amber-500' />}
            {tipo === 'transferencia' && <ArrowLeftRight className='size-5 text-blue-500' />}
            {titulos[tipo]}
          </DialogTitle>
          <DialogDescription>{descricoes[tipo]}</DialogDescription>
        </DialogHeader>

        {sucesso ? (
          <div className='flex flex-col items-center justify-center py-8 gap-3'>
            <div className='size-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center'>
              <PackagePlus className='size-6 text-emerald-600 dark:text-emerald-400' />
            </div>
            <p className='text-sm font-medium text-emerald-600 dark:text-emerald-400'>Movimentação registrada!</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
            {/* Info do item */}
            <div className='rounded-md border bg-muted/30 px-4 py-3 flex flex-col gap-1'>
              <p className='text-sm font-medium leading-tight'>{item.nome}</p>
              <div className='flex items-center gap-3 text-xs text-muted-foreground'>
                <span className='font-mono'>{item.sku}</span>
                <Separator orientation='vertical' className='h-3' />
                <span className='flex items-center gap-1'>
                  <MapPin className='size-3' />
                  {item.localizacao}
                </span>
                <Separator orientation='vertical' className='h-3' />
                <span>
                  Atual:{' '}
                  <strong className='text-foreground'>
                    {item.quantidade} {item.unidade}
                  </strong>
                </span>
              </div>
            </div>

            {tipo === 'transferencia' ? (
              <div className='grid grid-cols-2 gap-3'>
                <div className='flex flex-col gap-1.5'>
                  <Label>Origem</Label>
                  <Select
                    value={form.localizacaoOrigem}
                    onValueChange={(v) => setForm((f) => ({ ...f, localizacaoOrigem: v }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder='Selecione' />
                    </SelectTrigger>
                    <SelectContent>
                      {localizacoes.map((l) => (
                        <SelectItem key={l} value={l}>
                          {l}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className='flex flex-col gap-1.5'>
                  <Label>Destino</Label>
                  <Select
                    value={form.localizacaoDestino}
                    onValueChange={(v) => setForm((f) => ({ ...f, localizacaoDestino: v }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder='Selecione' />
                    </SelectTrigger>
                    <SelectContent>
                      {localizacoes
                        .filter((l) => l !== form.localizacaoOrigem)
                        .map((l) => (
                          <SelectItem key={l} value={l}>
                            {l}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            ) : null}

            <div className='flex flex-col gap-1.5'>
              <Label htmlFor='qtd'>{tipo === 'ajuste' ? 'Quantidade real (nova)' : 'Quantidade'}</Label>
              <Input
                id='qtd'
                type='number'
                min={tipo === 'ajuste' ? 0 : 1}
                max={tipo === 'saida' ? item.quantidade : undefined}
                placeholder='0'
                value={form.quantidade}
                onChange={(e) => setForm((f) => ({ ...f, quantidade: e.target.value }))}
                required
              />
              {qtd > 0 && tipo !== 'transferencia' && (
                <p className='text-xs text-muted-foreground'>
                  Quantidade após movimentação:{' '}
                  <strong
                    className={cn(
                      previewQuantidade() < item.estoqueMinimo
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-foreground'
                    )}
                  >
                    {previewQuantidade()} {item.unidade}
                  </strong>
                </p>
              )}
              {tipo === 'saida' && qtd > item.quantidade && (
                <p className='text-xs text-red-600 dark:text-red-400'>
                  Quantidade maior que o estoque disponível ({item.quantidade} {item.unidade}).
                </p>
              )}
            </div>

            <div className='flex flex-col gap-1.5'>
              <Label htmlFor='obs'>Observação</Label>
              <Textarea
                id='obs'
                placeholder='Ex.: Compra PO-2025-0412, retirada para equipe...'
                value={form.observacao}
                onChange={(e) => setForm((f) => ({ ...f, observacao: e.target.value }))}
                className='resize-none h-20'
              />
            </div>

            <DialogFooter>
              <Button type='button' variant='outline' onClick={onClose}>
                Cancelar
              </Button>
              <Button
                type='submit'
                disabled={
                  !form.quantidade ||
                  qtd <= 0 ||
                  (tipo === 'saida' && qtd > item.quantidade) ||
                  (tipo === 'transferencia' && (!form.localizacaoOrigem || !form.localizacaoDestino))
                }
              >
                Confirmar {config.label}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}

// ─── Painel de Histórico ─────────────────────────────────────────────────────

function PainelHistorico({ itemId, onClose }: { itemId: string | null; onClose: () => void }) {
  if (!itemId) return null
  const item = estoquesMock.find((i) => i.id === itemId)
  const movs = movimentacoesMock.filter((m) => m.itemId === itemId).sort((a, b) => b.data.localeCompare(a.data))

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className='sm:max-w-lg max-h-[80vh] flex flex-col'>
        <DialogHeader>
          <DialogTitle className='flex items-center gap-2'>
            <History className='size-5 text-muted-foreground' />
            Histórico de Movimentações
          </DialogTitle>
          <DialogDescription className='truncate'>
            {item?.nome} — <span className='font-mono'>{item?.sku}</span>
          </DialogDescription>
        </DialogHeader>
        <div className='flex-1 overflow-y-auto -mx-1 px-1'>
          {movs.length === 0 ? (
            <div className='flex flex-col items-center gap-2 py-10 text-muted-foreground'>
              <PackageOpen className='size-8 opacity-40' />
              <p className='text-sm'>Nenhuma movimentação registrada.</p>
            </div>
          ) : (
            <div className='flex flex-col divide-y'>
              {movs.map((m) => {
                const cfg = tipoMovConfig[m.tipo]
                const delta = m.quantidadeNova - m.quantidadeAnterior
                return (
                  <div key={m.id} className='py-3 flex items-start gap-3'>
                    <div
                      className={cn(
                        'mt-0.5 shrink-0 flex size-7 items-center justify-center rounded-full text-sm font-bold',
                        m.tipo === 'entrada' &&
                          'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400',
                        m.tipo === 'saida' && 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
                        m.tipo === 'ajuste' && 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
                        m.tipo === 'transferencia' && 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                      )}
                    >
                      {cfg.sinal}
                    </div>
                    <div className='flex-1 min-w-0'>
                      <div className='flex items-center justify-between gap-2'>
                        <span className={cn('text-sm font-medium', cfg.className)}>{cfg.label}</span>
                        <span
                          className={cn(
                            'text-sm font-mono font-semibold tabular-nums',
                            delta > 0
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : delta < 0
                                ? 'text-red-600 dark:text-red-400'
                                : 'text-amber-600 dark:text-amber-400'
                          )}
                        >
                          {m.tipo === 'ajuste'
                            ? `→ ${m.quantidadeNova}`
                            : m.tipo === 'transferencia'
                              ? `${m.quantidade} un`
                              : `${delta > 0 ? '+' : ''}${delta}`}
                        </span>
                      </div>
                      <p className='text-xs text-muted-foreground mt-0.5 line-clamp-2'>{m.observacao}</p>
                      {m.tipo === 'transferencia' && m.localizacaoOrigem && (
                        <p className='text-xs text-muted-foreground mt-0.5'>
                          {m.localizacaoOrigem} → {m.localizacaoDestino}
                        </p>
                      )}
                      <div className='flex items-center gap-2 mt-1 text-[11px] text-muted-foreground'>
                        <span>{m.data}</span>
                        <span>·</span>
                        <span>{m.responsavel}</span>
                        <span>·</span>
                        <span className='tabular-nums'>
                          {m.quantidadeAnterior} → {m.quantidadeNova}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant='outline' onClick={onClose}>
            Fechar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// ─── Componente Principal ─────────────────────────────────────────────────────

export default function EstoquePage() {
  // Tabela
  const [busca, setBusca] = React.useState('')
  const [filtroCategoria, setFiltroCategoria] = React.useState('todas')
  const [filtroStatus, setFiltroStatus] = React.useState<'todos' | StatusEstoque>('todos')
  const [filtroLocal, setFiltroLocal] = React.useState('todos')
  const [sortKey, setSortKey] = React.useState<SortKey>('nome')
  const [sortDir, setSortDir] = React.useState<SortDir>('asc')
  const [page, setPage] = React.useState(1)
  const [pageSize, setPageSize] = React.useState(10)

  // Modais
  const [modalTipo, setModalTipo] = React.useState<ModalTipo>(null)
  const [itemSelecionado, setItemSelecionado] = React.useState<ItemEstoque | null>(null)
  const [historicoItemId, setHistoricoItemId] = React.useState<string | null>(null)

  // KPIs
  const totalItens = estoquesMock.length
  const semEstoque = estoquesMock.filter((i) => i.status === 'sem_estoque').length
  const criticos = estoquesMock.filter((i) => i.status === 'critico').length
  const baixos = estoquesMock.filter((i) => i.status === 'baixo').length
  const alertas = semEstoque + criticos + baixos

  // Filtros ativos
  const filtrosAtivos = [
    filtroCategoria !== 'todas' && { key: 'categoria', label: `Categoria: ${filtroCategoria}` },
    filtroStatus !== 'todos' && {
      key: 'status',
      label: `Status: ${statusEstoqueConfig[filtroStatus as StatusEstoque]?.label}`
    },
    filtroLocal !== 'todos' && { key: 'local', label: `Local: ${filtroLocal}` }
  ].filter(Boolean) as { key: string; label: string }[]

  function limparFiltro(key: string) {
    if (key === 'categoria') setFiltroCategoria('todas')
    if (key === 'status') setFiltroStatus('todos')
    if (key === 'local') setFiltroLocal('todos')
  }

  // Filtragem
  const filtrados = React.useMemo(() => {
    return estoquesMock.filter((i) => {
      const match =
        busca === '' ||
        i.nome.toLowerCase().includes(busca.toLowerCase()) ||
        i.sku.toLowerCase().includes(busca.toLowerCase()) ||
        i.fornecedor.toLowerCase().includes(busca.toLowerCase()) ||
        i.localizacao.toLowerCase().includes(busca.toLowerCase())
      const cat = filtroCategoria === 'todas' || i.categoria === filtroCategoria
      const stat = filtroStatus === 'todos' || i.status === filtroStatus
      const loc = filtroLocal === 'todos' || i.localizacao === filtroLocal
      return match && cat && stat && loc
    })
  }, [busca, filtroCategoria, filtroStatus, filtroLocal])

  // Ordenação
  const sorted = React.useMemo(() => {
    return [...filtrados].sort((a, b) => {
      const va = a[sortKey]
      const vb = b[sortKey]
      const cmp = typeof va === 'string' ? va.localeCompare(vb as string) : (va as number) - (vb as number)
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [filtrados, sortKey, sortDir])

  // Paginação
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const pagina = Math.min(page, totalPages)
  const paginados = sorted.slice((pagina - 1) * pageSize, pagina * pageSize)

  React.useEffect(() => {
    setPage(1)
  }, [busca, filtroCategoria, filtroStatus, filtroLocal, pageSize])

  function handleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  function abrirModal(tipo: TipoMovimentacao, item: ItemEstoque) {
    setItemSelecionado(item)
    setModalTipo(tipo)
  }

  const locaisUnicos = [...new Set(estoquesMock.map((i) => i.localizacao))].sort()

  // Movimentações recentes globais para o resumo
  const movsRecentes = [...movimentacoesMock].sort((a, b) => b.data.localeCompare(a.data)).slice(0, 6)

  return (
    <TooltipProvider delayDuration={0}>
      <div className='flex flex-col gap-6'>
        {/* Header */}
        <div className='flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between'>
          <div>
            <h1 className='text-2xl font-semibold tracking-tight text-balance'>Estoque</h1>
            <p className='text-sm text-muted-foreground mt-0.5'>
              Controle operacional de {totalItens} itens armazenados
            </p>
          </div>
          {/* Ações rápidas */}
          <div className='flex flex-wrap gap-2'>
            <Button
              variant='outline'
              size='sm'
              className='gap-1.5 text-emerald-700 border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:text-emerald-400 dark:border-emerald-800 dark:hover:bg-emerald-900/20'
              onClick={() => abrirModal('entrada', estoquesMock[0])}
            >
              <PackagePlus className='size-4' />
              Entrada
            </Button>
            <Button
              variant='outline'
              size='sm'
              className='gap-1.5 text-red-700 border-red-300 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:border-red-800 dark:hover:bg-red-900/20'
              onClick={() => abrirModal('saida', estoquesMock[0])}
            >
              <PackageMinus className='size-4' />
              Saída
            </Button>
            <Button
              variant='outline'
              size='sm'
              className='gap-1.5 text-amber-700 border-amber-300 hover:bg-amber-50 hover:text-amber-700 dark:text-amber-400 dark:border-amber-800 dark:hover:bg-amber-900/20'
              onClick={() => abrirModal('ajuste', estoquesMock[0])}
            >
              <SlidersHorizontal className='size-4' />
              Ajuste
            </Button>
            <Button
              variant='outline'
              size='sm'
              className='gap-1.5 text-blue-700 border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:text-blue-400 dark:border-blue-800 dark:hover:bg-blue-900/20'
              onClick={() => abrirModal('transferencia', estoquesMock[0])}
            >
              <ArrowLeftRight className='size-4' />
              Transferência
            </Button>
          </div>
        </div>

        {/* KPIs */}
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-4'>
          <KpiCard label='Total de Itens' valor={totalItens} sub='SKUs cadastrados' icon={Warehouse} />
          <KpiCard
            label='Alertas de Estoque'
            valor={alertas}
            sub={`${semEstoque} sem estoque · ${criticos} críticos · ${baixos} baixos`}
            icon={AlertTriangle}
            destaque='danger'
          />
          <KpiCard
            label='Movimentações Hoje'
            valor={movsRecentes.filter((m) => m.data.startsWith('2025-05-05')).length}
            sub='Entradas, saídas e ajustes'
            icon={TrendingUp}
            destaque='info'
          />
          <KpiCard
            label='Localizações Ativas'
            valor={locaisUnicos.length}
            sub='Endereços de armazenagem'
            icon={MapPin}
          />
        </div>

        {/* Alerta de itens críticos */}
        {alertas > 0 && (
          <div className='flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 dark:bg-amber-900/10 dark:border-amber-800 px-4 py-3'>
            <AlertTriangle className='size-4 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0' />
            <div className='flex flex-col gap-0.5'>
              <p className='text-sm font-medium text-amber-800 dark:text-amber-300'>
                {alertas} {alertas === 1 ? 'item requer' : 'itens requerem'} atenção imediata
              </p>
              <p className='text-xs text-amber-700 dark:text-amber-400'>
                {semEstoque > 0 && `${semEstoque} sem estoque · `}
                {criticos > 0 && `${criticos} em nível crítico · `}
                {baixos > 0 && `${baixos} com estoque baixo`}
              </p>
            </div>
          </div>
        )}

        <div className='grid grid-cols-1 xl:grid-cols-3 gap-6'>
          {/* Coluna principal — tabela */}
          <div className='xl:col-span-2 flex flex-col gap-4'>
            {/* Filtros e busca */}
            <div className='flex flex-col gap-3'>
              <div className='flex flex-col sm:flex-row gap-2'>
                <div className='relative flex-1'>
                  <Search className='absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none' />
                  <Input
                    placeholder='Buscar por nome, SKU, localização ou fornecedor...'
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                    className='pl-9'
                  />
                </div>
                <div className='flex gap-2 flex-wrap'>
                  <Select value={filtroCategoria} onValueChange={setFiltroCategoria}>
                    <SelectTrigger className='w-[150px]'>
                      <Filter className='size-4 text-muted-foreground mr-1' />
                      <SelectValue placeholder='Categoria' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='todas'>Todas as categorias</SelectItem>
                      {categorias.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={filtroStatus} onValueChange={(v) => setFiltroStatus(v as 'todos' | StatusEstoque)}>
                    <SelectTrigger className='w-[130px]'>
                      <SelectValue placeholder='Status' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='todos'>Todos os status</SelectItem>
                      {(Object.keys(statusEstoqueConfig) as StatusEstoque[]).map((s) => (
                        <SelectItem key={s} value={s}>
                          {statusEstoqueConfig[s].label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={filtroLocal} onValueChange={setFiltroLocal}>
                    <SelectTrigger className='w-[120px]'>
                      <MapPin className='size-4 text-muted-foreground mr-1' />
                      <SelectValue placeholder='Local' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='todos'>Todos os locais</SelectItem>
                      {locaisUnicos.map((l) => (
                        <SelectItem key={l} value={l}>
                          {l}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Chips */}
              {filtrosAtivos.length > 0 && (
                <div className='flex flex-wrap gap-2 items-center'>
                  <span className='text-xs text-muted-foreground'>Filtros ativos:</span>
                  {filtrosAtivos.map((f) => (
                    <Badge
                      key={f.key}
                      variant='secondary'
                      className='gap-1 pl-2 pr-1 cursor-pointer hover:bg-muted'
                      onClick={() => limparFiltro(f.key)}
                    >
                      {f.label}
                      <X className='size-3' />
                    </Badge>
                  ))}
                  <Button
                    variant='ghost'
                    size='sm'
                    className='h-6 text-xs text-muted-foreground hover:text-foreground px-2'
                    onClick={() => {
                      setFiltroCategoria('todas')
                      setFiltroStatus('todos')
                      setFiltroLocal('todos')
                    }}
                  >
                    Limpar tudo
                  </Button>
                </div>
              )}
            </div>

            {/* Tabela */}
            <div className='rounded-lg border bg-card overflow-hidden'>
              <Table>
                <TableHeader>
                  <TableRow className='bg-muted/30 hover:bg-muted/30'>
                    <TableHead className='w-[90px]'>
                      <button
                        className='flex items-center gap-1.5 font-medium text-foreground hover:text-primary transition-colors'
                        onClick={() => handleSort('sku')}
                      >
                        SKU <SortIcon col='sku' sortKey={sortKey} sortDir={sortDir} />
                      </button>
                    </TableHead>
                    <TableHead>
                      <button
                        className='flex items-center gap-1.5 font-medium text-foreground hover:text-primary transition-colors'
                        onClick={() => handleSort('nome')}
                      >
                        Item <SortIcon col='nome' sortKey={sortKey} sortDir={sortDir} />
                      </button>
                    </TableHead>
                    <TableHead className='hidden lg:table-cell'>
                      <button
                        className='flex items-center gap-1.5 font-medium text-foreground hover:text-primary transition-colors'
                        onClick={() => handleSort('localizacao')}
                      >
                        Local <SortIcon col='localizacao' sortKey={sortKey} sortDir={sortDir} />
                      </button>
                    </TableHead>
                    <TableHead className='hidden md:table-cell'>
                      <button
                        className='flex items-center gap-1.5 font-medium text-foreground hover:text-primary transition-colors'
                        onClick={() => handleSort('quantidade')}
                      >
                        Qtd. <SortIcon col='quantidade' sortKey={sortKey} sortDir={sortDir} />
                      </button>
                    </TableHead>
                    <TableHead>
                      <button
                        className='flex items-center gap-1.5 font-medium text-foreground hover:text-primary transition-colors'
                        onClick={() => handleSort('status')}
                      >
                        Status <SortIcon col='status' sortKey={sortKey} sortDir={sortDir} />
                      </button>
                    </TableHead>
                    <TableHead className='w-[40px]' />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginados.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className='h-48 text-center'>
                        <div className='flex flex-col items-center gap-2 text-muted-foreground'>
                          <PackageOpen className='size-8 opacity-40' />
                          <p className='text-sm font-medium'>Nenhum item encontrado</p>
                          <p className='text-xs'>Tente ajustar os filtros ou a busca.</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    paginados.map((item) => {
                      const sc = statusEstoqueConfig[item.status]
                      const isAlerta =
                        item.status === 'critico' || item.status === 'sem_estoque' || item.status === 'baixo'
                      return (
                        <TableRow key={item.id} className={cn('group', isAlerta && 'bg-red-50/30 dark:bg-red-900/5')}>
                          <TableCell>
                            <span className='font-mono text-xs text-muted-foreground'>{item.sku}</span>
                          </TableCell>
                          <TableCell>
                            <div className='flex flex-col gap-0.5 min-w-0'>
                              <span className='font-medium text-sm truncate max-w-[180px]'>{item.nome}</span>
                              <div className='flex items-center gap-1.5 text-xs text-muted-foreground'>
                                <span>{item.categoria}</span>
                                <span className='lg:hidden'>· {item.localizacao}</span>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className='hidden lg:table-cell'>
                            <div className='flex items-center gap-1.5 text-sm'>
                              <MapPin className='size-3 text-muted-foreground shrink-0' />
                              <span className='font-mono text-xs'>{item.localizacao}</span>
                            </div>
                          </TableCell>
                          <TableCell className='hidden md:table-cell'>
                            <div className='flex flex-col gap-0.5'>
                              <span
                                className={cn(
                                  'font-semibold text-sm tabular-nums',
                                  item.status === 'sem_estoque' && 'text-muted-foreground',
                                  item.status === 'critico' && 'text-red-600 dark:text-red-400',
                                  item.status === 'baixo' && 'text-amber-600 dark:text-amber-400'
                                )}
                              >
                                {item.quantidade} {item.unidade}
                              </span>
                              <span className='text-[10px] text-muted-foreground tabular-nums'>
                                mín {item.estoqueMinimo} · máx {item.estoqueMaximo}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={cn('text-xs border whitespace-nowrap', sc.className)}>
                              {isAlerta && <span className='mr-1'>·</span>}
                              {sc.label}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className='flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity'>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    variant='ghost'
                                    size='icon'
                                    className='size-7'
                                    onClick={() => abrirModal('entrada', item)}
                                  >
                                    <PackagePlus className='size-3.5 text-emerald-600' />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>Entrada</TooltipContent>
                              </Tooltip>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    variant='ghost'
                                    size='icon'
                                    className='size-7'
                                    onClick={() => abrirModal('saida', item)}
                                  >
                                    <PackageMinus className='size-3.5 text-red-600' />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>Saída</TooltipContent>
                              </Tooltip>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    variant='ghost'
                                    size='icon'
                                    className='size-7'
                                    onClick={() => setHistoricoItemId(item.id)}
                                  >
                                    <History className='size-3.5 text-muted-foreground' />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>Histórico</TooltipContent>
                              </Tooltip>
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Paginação */}
            <div className='flex flex-col sm:flex-row items-center justify-between gap-3'>
              <div className='flex items-center gap-2 text-sm text-muted-foreground'>
                <span>Linhas por página:</span>
                <Select value={String(pageSize)} onValueChange={(v) => setPageSize(Number(v))}>
                  <SelectTrigger className='h-8 w-[70px]'>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PAGE_SIZE_OPTIONS.map((s) => (
                      <SelectItem key={s} value={String(s)}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Separator orientation='vertical' className='h-4 mx-1' />
                <span>
                  {sorted.length === 0
                    ? '0 resultados'
                    : `${(pagina - 1) * pageSize + 1}–${Math.min(pagina * pageSize, sorted.length)} de ${sorted.length}`}
                </span>
              </div>
              <div className='flex items-center gap-1'>
                <Button
                  variant='outline'
                  size='icon'
                  className='size-8'
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={pagina <= 1}
                  aria-label='Página anterior'
                >
                  <ChevronLeft className='size-4' />
                </Button>
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter((p) => p === 1 || p === totalPages || Math.abs(p - pagina) <= 1)
                  .reduce<(number | '...')[]>((acc, p, idx, arr) => {
                    if (idx > 0 && (p as number) - (arr[idx - 1] as number) > 1) acc.push('...')
                    acc.push(p)
                    return acc
                  }, [])
                  .map((p, i) =>
                    p === '...' ? (
                      <span key={`ellipsis-${i}`} className='px-2 text-muted-foreground text-sm'>
                        …
                      </span>
                    ) : (
                      <Button
                        key={p}
                        variant={pagina === p ? 'default' : 'outline'}
                        size='icon'
                        className='size-8'
                        onClick={() => setPage(p as number)}
                      >
                        <span className='text-xs'>{p}</span>
                      </Button>
                    )
                  )}
                <Button
                  variant='outline'
                  size='icon'
                  className='size-8'
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={pagina >= totalPages}
                  aria-label='Próxima página'
                >
                  <ChevronRight className='size-4' />
                </Button>
              </div>
            </div>
          </div>

          {/* Coluna lateral — histórico resumido */}
          <div className='flex flex-col gap-4'>
            <Card>
              <CardHeader className='pb-3 pt-5 px-5'>
                <CardTitle className='text-sm font-semibold flex items-center gap-2'>
                  <History className='size-4 text-muted-foreground' />
                  Movimentações Recentes
                </CardTitle>
              </CardHeader>
              <CardContent className='px-5 pb-5'>
                <div className='flex flex-col divide-y'>
                  {movsRecentes.map((m) => {
                    const item = estoquesMock.find((i) => i.id === m.itemId)
                    const cfg = tipoMovConfig[m.tipo]
                    const delta = m.quantidadeNova - m.quantidadeAnterior
                    return (
                      <div key={m.id} className='py-3 flex items-start gap-3'>
                        <div
                          className={cn(
                            'mt-0.5 shrink-0 flex size-6 items-center justify-center rounded-full text-[10px] font-bold',
                            m.tipo === 'entrada' &&
                              'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400',
                            m.tipo === 'saida' && 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
                            m.tipo === 'ajuste' &&
                              'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
                            m.tipo === 'transferencia' &&
                              'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                          )}
                        >
                          {cfg.sinal}
                        </div>
                        <div className='flex-1 min-w-0'>
                          <p className='text-xs font-medium truncate leading-tight'>{item?.nome ?? 'Item'}</p>
                          <div className='flex items-center justify-between mt-0.5'>
                            <span className={cn('text-xs', cfg.className)}>{cfg.label}</span>
                            <span
                              className={cn(
                                'text-xs font-mono font-semibold tabular-nums',
                                delta > 0
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : delta < 0
                                    ? 'text-red-600 dark:text-red-400'
                                    : 'text-amber-600 dark:text-amber-400'
                              )}
                            >
                              {m.tipo === 'ajuste'
                                ? `→ ${m.quantidadeNova}`
                                : m.tipo === 'transferencia'
                                  ? `${m.quantidade}`
                                  : `${delta > 0 ? '+' : ''}${delta}`}
                            </span>
                          </div>
                          <p className='text-[10px] text-muted-foreground mt-0.5 truncate'>{m.data}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Itens que precisam de atenção */}
            <Card>
              <CardHeader className='pb-3 pt-5 px-5'>
                <CardTitle className='text-sm font-semibold flex items-center gap-2'>
                  <AlertTriangle className='size-4 text-amber-500' />
                  Atenção Imediata
                </CardTitle>
              </CardHeader>
              <CardContent className='px-5 pb-5'>
                {alertas === 0 ? (
                  <p className='text-xs text-muted-foreground text-center py-4'>
                    Todos os itens estão dentro do nível ideal.
                  </p>
                ) : (
                  <div className='flex flex-col gap-3'>
                    {estoquesMock
                      .filter((i) => i.status === 'sem_estoque' || i.status === 'critico' || i.status === 'baixo')
                      .sort((a, b) => {
                        const ordem = { sem_estoque: 0, critico: 1, baixo: 2, normal: 3, excesso: 4 }
                        return ordem[a.status] - ordem[b.status]
                      })
                      .map((item) => {
                        const sc = statusEstoqueConfig[item.status]
                        const pct = porcentagemEstoque(item)
                        return (
                          <div key={item.id} className='flex flex-col gap-1.5'>
                            <div className='flex items-start justify-between gap-2'>
                              <p className='text-xs font-medium leading-tight line-clamp-2 flex-1'>{item.nome}</p>
                              <Badge className={cn('text-[10px] border shrink-0 px-1.5 py-0', sc.className)}>
                                {sc.label}
                              </Badge>
                            </div>

                            <div className='flex gap-1'>
                              <Button
                                variant='outline'
                                size='sm'
                                className='h-6 text-[10px] px-2 flex-1 text-emerald-700 border-emerald-200 hover:bg-emerald-50 dark:text-emerald-400 dark:border-emerald-800 dark:hover:bg-emerald-900/20'
                                onClick={() => abrirModal('entrada', item)}
                              >
                                <PackagePlus className='size-3 mr-1' /> Entrada
                              </Button>
                              <Button
                                variant='ghost'
                                size='sm'
                                className='h-6 text-[10px] px-2 text-muted-foreground'
                                onClick={() => setHistoricoItemId(item.id)}
                              >
                                <History className='size-3 mr-1' /> Histórico
                              </Button>
                            </div>
                          </div>
                        )
                      })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Modais */}
      <ModalAcao
        tipo={modalTipo}
        item={itemSelecionado}
        onClose={() => {
          setModalTipo(null)
          setItemSelecionado(null)
        }}
      />
      <PainelHistorico itemId={historicoItemId} onClose={() => setHistoricoItemId(null)} />
    </TooltipProvider>
  )
}
