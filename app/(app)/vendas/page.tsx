'use client'

import * as React from 'react'
import {
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  X,
  Eye,
  FileText,
  RefreshCw,
  ShoppingCart,
  TrendingUp,
  Clock,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Printer,
  CheckCircle2,
  Truck,
  PackageCheck,
  AlertCircle,
  DollarSign,
  CreditCard,
  Receipt,
  User,
  MapPin,
  Phone,
  Mail,
  Hash,
  Calendar,
  Package
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import {
  vendasMock,
  statusConfig,
  metodoPagamentoConfig,
  calcularKpisVendas,
  vendedores,
  type Venda,
  type StatusVenda,
  type MetodoPagamento
} from '@/lib/vendas-data'

// ─── Tipos internos ───────────────────────────────────────────────────────────

type SortKey = 'numero' | 'cliente' | 'status' | 'metodoPagamento' | 'total' | 'data'
type SortDir = 'asc' | 'desc'
type ModalTipo = 'visualizar' | 'comprovante' | 'status' | null

const PAGE_SIZE_OPTIONS = [10, 20, 50]

const formatarMoeda = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

const formatarData = (data: string, hora?: string) => {
  const [ano, mes, dia] = data.split('-')
  return hora ? `${dia}/${mes}/${ano} ${hora}` : `${dia}/${mes}/${ano}`
}

// ─── KPI Card ─────────────────────────────────────────────────────────────────

function KpiCard({
  label,
  valor,
  sub,
  icon: Icon,
  destaque
}: {
  label: string
  valor: string
  sub?: string
  icon: React.ComponentType<{ className?: string }>
  destaque?: 'warning' | 'danger' | 'success' | 'info'
}) {
  const paleta = {
    warning: { text: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-900/30' },
    danger: { text: 'text-red-600 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/30' },
    success: { text: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
    info: { text: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/30' }
  }[destaque ?? 'info'] ?? { text: 'text-primary', bg: 'bg-primary/10' }

  return (
    <Card>
      <CardHeader className='flex flex-row items-center justify-between'>
        <CardTitle className='text-sm font-medium text-muted-foreground'>{label}</CardTitle>
        <span className={cn('flex items-center justify-center rounded-md p-1.5', paleta.bg)}>
          <Icon className={cn('size-4', paleta.text)} />
        </span>
      </CardHeader>
      <CardContent>
        <p className={cn('text-2xl font-bold tracking-tight', paleta.text)}>{valor}</p>
        {sub && <p className='text-xs text-muted-foreground mt-1'>{sub}</p>}
      </CardContent>
    </Card>
  )
}

// ─── Badge de Status ──────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: StatusVenda }) {
  const cfg = statusConfig[status]
  return (
    <span
      className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium', cfg.cor, cfg.corTexto)}
    >
      {cfg.label}
    </span>
  )
}

// ─── Ícone de ordenação ───────────────────────────────────────────────────────

function SortIcon({ col, sortKey, sortDir }: { col: SortKey; sortKey: SortKey; sortDir: SortDir }) {
  if (sortKey !== col) return <ArrowUpDown className='size-3.5 text-muted-foreground/50' />
  return sortDir === 'asc' ? (
    <ArrowUp className='size-3.5 text-primary' />
  ) : (
    <ArrowDown className='size-3.5 text-primary' />
  )
}

// ─── Modal: Visualizar Venda ──────────────────────────────────────────────────

function ModalVisualizar({ venda, onClose }: { venda: Venda | null; onClose: () => void }) {
  if (!venda) return null
  const cfg = statusConfig[venda.status]
  const metodo = metodoPagamentoConfig[venda.metodoPagamento]

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className='sm:max-w-2xl max-h-[85vh] flex flex-col'>
        <DialogHeader>
          <DialogTitle className='flex items-center gap-2'>
            <Eye className='size-5 text-primary' />
            Detalhes da Venda
          </DialogTitle>
          <DialogDescription>
            {venda.numero} · {formatarData(venda.data, venda.hora)}
          </DialogDescription>
        </DialogHeader>

        <div className='flex-1 overflow-y-auto flex flex-col gap-5 pr-1'>
          {/* Status e pagamento */}
          <div className='flex flex-wrap items-center gap-3'>
            <StatusBadge status={venda.status} />
            <span
              className={cn(
                'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
                'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
              )}
            >
              {metodo.label}
            </span>
            {venda.rastreio && (
              <span className='inline-flex items-center gap-1 text-xs text-muted-foreground font-mono'>
                <Truck className='size-3' />
                {venda.rastreio}
              </span>
            )}
          </div>

          {/* Cliente */}
          <div className='rounded-lg border bg-muted/30 p-4 flex flex-col gap-2'>
            <p className='text-xs font-semibold uppercase tracking-wide text-muted-foreground'>Cliente</p>
            <div className='flex flex-col gap-1.5'>
              <div className='flex items-center gap-2'>
                <User className='size-3.5 text-muted-foreground shrink-0' />
                <span className='text-sm font-medium'>{venda.cliente}</span>
              </div>
              <div className='flex items-center gap-2 text-xs text-muted-foreground'>
                <Mail className='size-3 shrink-0' />
                <span>{venda.clienteEmail}</span>
              </div>
              <div className='flex items-center gap-2 text-xs text-muted-foreground'>
                <Phone className='size-3 shrink-0' />
                <span>{venda.clienteTelefone}</span>
              </div>
              <div className='flex items-start gap-2 text-xs text-muted-foreground'>
                <MapPin className='size-3 shrink-0 mt-0.5' />
                <span>{venda.endereco}</span>
              </div>
            </div>
          </div>

          {/* Itens */}
          <div className='flex flex-col gap-2'>
            <p className='text-xs font-semibold uppercase tracking-wide text-muted-foreground'>Itens do Pedido</p>
            <div className='rounded-lg border overflow-hidden'>
              <Table>
                <TableHeader>
                  <TableRow className='bg-muted/50'>
                    <TableHead className='text-xs h-8'>Produto</TableHead>
                    <TableHead className='text-xs h-8 text-right'>Qtd.</TableHead>
                    <TableHead className='text-xs h-8 text-right'>Preço Unit.</TableHead>
                    <TableHead className='text-xs h-8 text-right'>Desc.</TableHead>
                    <TableHead className='text-xs h-8 text-right'>Subtotal</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {venda.itens.map((item, i) => {
                    const sub = item.quantidade * item.precoUnitario * (1 - item.desconto / 100)
                    return (
                      <TableRow key={i}>
                        <TableCell className='py-2'>
                          <div>
                            <p className='text-sm font-medium'>{item.descricao}</p>
                            <p className='text-xs text-muted-foreground font-mono'>{item.sku}</p>
                          </div>
                        </TableCell>
                        <TableCell className='text-right text-sm tabular-nums'>{item.quantidade}</TableCell>
                        <TableCell className='text-right text-sm tabular-nums'>
                          {formatarMoeda(item.precoUnitario)}
                        </TableCell>
                        <TableCell className='text-right text-sm tabular-nums text-muted-foreground'>
                          {item.desconto > 0 ? `${item.desconto}%` : '—'}
                        </TableCell>
                        <TableCell className='text-right text-sm tabular-nums font-medium'>
                          {formatarMoeda(sub)}
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Totais */}
          <div className='flex justify-end'>
            <div className='flex flex-col gap-1.5 min-w-[220px]'>
              <div className='flex justify-between text-sm text-muted-foreground'>
                <span>Subtotal</span>
                <span className='tabular-nums'>{formatarMoeda(venda.subtotal)}</span>
              </div>
              {venda.desconto > 0 && (
                <div className='flex justify-between text-sm text-muted-foreground'>
                  <span>Desconto</span>
                  <span className='tabular-nums text-red-600 dark:text-red-400'>- {formatarMoeda(venda.desconto)}</span>
                </div>
              )}
              <div className='flex justify-between text-sm text-muted-foreground'>
                <span>Frete</span>
                <span className='tabular-nums'>{venda.frete === 0 ? 'Grátis' : formatarMoeda(venda.frete)}</span>
              </div>
              <Separator />
              <div className='flex justify-between text-base font-bold'>
                <span>Total</span>
                <span className='tabular-nums text-primary'>{formatarMoeda(venda.total)}</span>
              </div>
            </div>
          </div>

          {/* Observação */}
          {venda.observacao && (
            <div className='rounded-md border-l-4 border-amber-400 bg-amber-50 dark:bg-amber-900/20 px-4 py-3'>
              <p className='text-xs font-semibold text-amber-700 dark:text-amber-400 mb-1'>Observação</p>
              <p className='text-sm text-muted-foreground'>{venda.observacao}</p>
            </div>
          )}

          {/* Rodapé info */}
          <div className='flex flex-wrap gap-4 text-xs text-muted-foreground border-t pt-4'>
            <span className='flex items-center gap-1'>
              <User className='size-3' /> Vendedor: <strong className='text-foreground'>{venda.vendedor}</strong>
            </span>
            <span className='flex items-center gap-1'>
              <Calendar className='size-3' /> Data:{' '}
              <strong className='text-foreground'>{formatarData(venda.data, venda.hora)}</strong>
            </span>
            <span className='flex items-center gap-1'>
              <Hash className='size-3' /> N.º: <strong className='text-foreground font-mono'>{venda.numero}</strong>
            </span>
          </div>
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

// ─── Modal: Comprovante ───────────────────────────────────────────────────────

function ModalComprovante({ venda, onClose }: { venda: Venda | null; onClose: () => void }) {
  if (!venda) return null
  const metodo = metodoPagamentoConfig[venda.metodoPagamento]

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className='sm:max-w-md'>
        <DialogHeader>
          <DialogTitle className='flex items-center gap-2'>
            <FileText className='size-5 text-primary' />
            Comprovante de Venda
          </DialogTitle>
          <DialogDescription>Visualize e imprima o comprovante da venda.</DialogDescription>
        </DialogHeader>

        {/* Corpo do comprovante */}
        <div
          id='comprovante-print'
          className='rounded-lg border bg-white dark:bg-muted/20 p-6 flex flex-col gap-4 font-mono text-xs'
        >
          <div className='flex flex-col items-center gap-1 text-center border-b pb-4'>
            <p className='text-base font-bold text-foreground'>NexusERP</p>
            <p className='text-muted-foreground'>Comprovante de Venda</p>
            <p className='text-muted-foreground'>{formatarData(venda.data, venda.hora)}</p>
          </div>

          <div className='flex flex-col gap-1'>
            <div className='flex justify-between'>
              <span className='text-muted-foreground'>Nº Pedido</span>
              <span className='font-bold'>{venda.numero}</span>
            </div>
            <div className='flex justify-between'>
              <span className='text-muted-foreground'>Cliente</span>
              <span className='truncate max-w-[180px] text-right'>{venda.cliente}</span>
            </div>
            <div className='flex justify-between'>
              <span className='text-muted-foreground'>Vendedor</span>
              <span>{venda.vendedor}</span>
            </div>
            <div className='flex justify-between'>
              <span className='text-muted-foreground'>Pagamento</span>
              <span>{metodo.label}</span>
            </div>
          </div>

          <Separator />

          <div className='flex flex-col gap-1'>
            {venda.itens.map((item, i) => {
              const sub = item.quantidade * item.precoUnitario * (1 - item.desconto / 100)
              return (
                <div key={i} className='flex flex-col gap-0.5'>
                  <div className='flex justify-between'>
                    <span className='truncate max-w-[180px]'>{item.descricao}</span>
                  </div>
                  <div className='flex justify-between text-muted-foreground pl-2'>
                    <span>
                      {item.quantidade}x {formatarMoeda(item.precoUnitario)}
                      {item.desconto > 0 ? ` (-${item.desconto}%)` : ''}
                    </span>
                    <span>{formatarMoeda(sub)}</span>
                  </div>
                </div>
              )
            })}
          </div>

          <Separator />

          <div className='flex flex-col gap-1'>
            <div className='flex justify-between text-muted-foreground'>
              <span>Subtotal</span>
              <span>{formatarMoeda(venda.subtotal)}</span>
            </div>
            {venda.desconto > 0 && (
              <div className='flex justify-between text-muted-foreground'>
                <span>Desconto</span>
                <span>- {formatarMoeda(venda.desconto)}</span>
              </div>
            )}
            <div className='flex justify-between text-muted-foreground'>
              <span>Frete</span>
              <span>{venda.frete === 0 ? 'Grátis' : formatarMoeda(venda.frete)}</span>
            </div>
            <div className='flex justify-between text-base font-bold text-foreground mt-1'>
              <span>TOTAL</span>
              <span>{formatarMoeda(venda.total)}</span>
            </div>
          </div>

          {venda.rastreio && (
            <>
              <Separator />
              <div className='flex flex-col gap-0.5'>
                <span className='text-muted-foreground'>Código de Rastreio</span>
                <span className='font-bold'>{venda.rastreio}</span>
              </div>
            </>
          )}

          <p className='text-center text-muted-foreground border-t pt-3'>Obrigado pela preferência!</p>
        </div>

        <DialogFooter className='gap-2'>
          <Button variant='outline' onClick={onClose}>
            Fechar
          </Button>
          <Button onClick={() => window.print()}>
            <Printer className='size-4 mr-2' />
            Imprimir
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// ─── Modal: Atualizar Status ──────────────────────────────────────────────────

function ModalStatus({
  venda,
  onClose,
  onConfirm
}: {
  venda: Venda | null
  onClose: () => void
  onConfirm: (id: string, novoStatus: StatusVenda) => void
}) {
  const [novoStatus, setNovoStatus] = React.useState<StatusVenda | ''>('')
  const [sucesso, setSucesso] = React.useState(false)

  React.useEffect(() => {
    setNovoStatus('')
    setSucesso(false)
  }, [venda])

  if (!venda) return null

  const proximos = statusConfig[venda.status].proximosStatus

  function handleConfirmar() {
    if (!novoStatus) return
    setSucesso(true)
    onConfirm(venda!.id, novoStatus)
    setTimeout(() => {
      setSucesso(false)
      onClose()
    }, 1400)
  }

  const iconeStatus: Partial<Record<StatusVenda, React.ReactNode>> = {
    pago: <CheckCircle2 className='size-4 text-emerald-500' />,
    em_separacao: <Package className='size-4 text-blue-500' />,
    enviado: <Truck className='size-4 text-indigo-500' />,
    entregue: <PackageCheck className='size-4 text-teal-500' />,
    cancelado: <XCircle className='size-4 text-red-500' />,
    reembolsado: <Receipt className='size-4 text-purple-500' />,
    aguardando_pagamento: <AlertCircle className='size-4 text-amber-500' />
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className='sm:max-w-md'>
        <DialogHeader>
          <DialogTitle className='flex items-center gap-2'>
            <RefreshCw className='size-5 text-primary' />
            Atualizar Status
          </DialogTitle>
          <DialogDescription>Altere o status do pedido {venda.numero}.</DialogDescription>
        </DialogHeader>

        {sucesso ? (
          <div className='flex flex-col items-center justify-center py-10 gap-3'>
            <div className='size-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center'>
              <CheckCircle2 className='size-6 text-emerald-600 dark:text-emerald-400' />
            </div>
            <p className='text-sm font-medium text-emerald-600 dark:text-emerald-400'>Status atualizado!</p>
          </div>
        ) : (
          <div className='flex flex-col gap-5'>
            {/* Info do pedido */}
            <div className='rounded-md border bg-muted/30 px-4 py-3 flex flex-col gap-2'>
              <div className='flex items-center justify-between'>
                <span className='text-sm font-medium truncate'>{venda.cliente}</span>
                <span className='text-xs text-muted-foreground font-mono ml-2 shrink-0'>{venda.numero}</span>
              </div>
              <div className='flex items-center gap-2'>
                <span className='text-xs text-muted-foreground'>Status atual:</span>
                <StatusBadge status={venda.status} />
              </div>
            </div>

            {/* Seleção do novo status */}
            {proximos.length === 0 ? (
              <div className='rounded-md bg-muted/50 px-4 py-4 text-sm text-muted-foreground text-center'>
                Este pedido está em um estado final e não pode ser alterado.
              </div>
            ) : (
              <div className='flex flex-col gap-2'>
                <p className='text-sm font-medium text-muted-foreground'>Novo status</p>
                <div className='grid gap-2'>
                  {proximos.map((s) => (
                    <button
                      key={s}
                      type='button'
                      onClick={() => setNovoStatus(s)}
                      className={cn(
                        'flex items-center gap-3 rounded-md border px-4 py-3 text-left transition-colors',
                        'hover:bg-muted/60',
                        novoStatus === s
                          ? 'border-primary bg-primary/5 ring-1 ring-primary'
                          : 'border-border bg-muted/20'
                      )}
                    >
                      <span>{iconeStatus[s]}</span>
                      <span className='text-sm font-medium'>{statusConfig[s].label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <DialogFooter>
              <Button variant='outline' onClick={onClose}>
                Cancelar
              </Button>
              {proximos.length > 0 && (
                <Button onClick={handleConfirmar} disabled={!novoStatus}>
                  Confirmar
                </Button>
              )}
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

// ─── Componente Principal ─────────────────────────────────────────────────────

export default function VendasPage() {
  // Estado da tabela
  const [vendas, setVendas] = React.useState<Venda[]>(vendasMock)
  const [busca, setBusca] = React.useState('')
  const [filtroStatus, setFiltroStatus] = React.useState<StatusVenda | 'todos'>('todos')
  const [filtroMetodo, setFiltroMetodo] = React.useState<MetodoPagamento | 'todos'>('todos')
  const [filtroVendedor, setFiltroVendedor] = React.useState('todos')
  const [sortKey, setSortKey] = React.useState<SortKey>('data')
  const [sortDir, setSortDir] = React.useState<SortDir>('desc')
  const [page, setPage] = React.useState(1)
  const [pageSize, setPageSize] = React.useState(10)

  // Modais
  const [modal, setModal] = React.useState<ModalTipo>(null)
  const [vendaSelecionada, setVendaSelecionada] = React.useState<Venda | null>(null)

  // KPIs
  const kpis = React.useMemo(() => calcularKpisVendas(vendas), [vendas])

  // Filtros ativos (chips)
  const filtrosAtivos = [
    filtroStatus !== 'todos' && { key: 'status', label: `Status: ${statusConfig[filtroStatus as StatusVenda]?.label}` },
    filtroMetodo !== 'todos' && {
      key: 'metodo',
      label: `Pagamento: ${metodoPagamentoConfig[filtroMetodo as MetodoPagamento]?.label}`
    },
    filtroVendedor !== 'todos' && { key: 'vendedor', label: `Vendedor: ${filtroVendedor}` }
  ].filter(Boolean) as { key: string; label: string }[]

  function limparFiltro(key: string) {
    if (key === 'status') setFiltroStatus('todos')
    if (key === 'metodo') setFiltroMetodo('todos')
    if (key === 'vendedor') setFiltroVendedor('todos')
    setPage(1)
  }

  // Ordenação
  function toggleSort(col: SortKey) {
    if (sortKey === col) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else {
      setSortKey(col)
      setSortDir('asc')
    }
    setPage(1)
  }

  // Ações de modal
  function abrirModal(tipo: ModalTipo, venda: Venda) {
    setVendaSelecionada(venda)
    setModal(tipo)
  }

  function fecharModal() {
    setModal(null)
    setVendaSelecionada(null)
  }

  function confirmarStatus(id: string, novoStatus: StatusVenda) {
    setVendas((prev) => prev.map((v) => (v.id === id ? { ...v, status: novoStatus } : v)))
  }

  // Pipeline de dados
  const filtrados = React.useMemo(() => {
    const q = busca.toLowerCase()
    return vendas.filter((v) => {
      const match =
        busca === '' ||
        v.numero.toLowerCase().includes(q) ||
        v.cliente.toLowerCase().includes(q) ||
        v.vendedor.toLowerCase().includes(q) ||
        v.clienteEmail.toLowerCase().includes(q)
      const st = filtroStatus === 'todos' || v.status === filtroStatus
      const mt = filtroMetodo === 'todos' || v.metodoPagamento === filtroMetodo
      const vd = filtroVendedor === 'todos' || v.vendedor === filtroVendedor
      return match && st && mt && vd
    })
  }, [vendas, busca, filtroStatus, filtroMetodo, filtroVendedor])

  const sorted = React.useMemo(() => {
    return [...filtrados].sort((a, b) => {
      let cmp = 0
      if (sortKey === 'total') cmp = a.total - b.total
      else if (sortKey === 'data') cmp = a.data.localeCompare(b.data) || a.hora.localeCompare(b.hora)
      else {
        const va = a[sortKey] as string
        const vb = b[sortKey] as string
        cmp = va.localeCompare(vb)
      }
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [filtrados, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const pagina = Math.min(page, totalPages)
  const paginados = sorted.slice((pagina - 1) * pageSize, pagina * pageSize)

  React.useEffect(() => setPage(1), [busca, filtroStatus, filtroMetodo, filtroVendedor, pageSize])

  // ─── Render ─────────────────────────────────────────────────────────────────

  return (
    <TooltipProvider>
      <div className='flex flex-col gap-6'>
        {/* ── KPIs ── */}
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-4'>
          <KpiCard
            label='Faturamento Total'
            valor={formatarMoeda(kpis.totalFaturado)}
            sub={`${kpis.totalVendas} venda${kpis.totalVendas !== 1 ? 's' : ''} no período`}
            icon={TrendingUp}
            destaque='info'
          />
          <KpiCard
            label='Ticket Médio'
            valor={formatarMoeda(kpis.ticketMedio)}
            sub='Média por pedido ativo'
            icon={DollarSign}
            destaque='success'
          />
          <KpiCard
            label='Aguardando Ação'
            valor={String(kpis.pendentes)}
            sub='Pendentes ou aguard. pgto.'
            icon={Clock}
            destaque='warning'
          />
          <KpiCard
            label='Cancelamentos'
            valor={String(kpis.canceladas)}
            sub={`${kpis.entregues} entregues com sucesso`}
            icon={XCircle}
            destaque='danger'
          />
        </div>

        {/* ── Barra de filtros ── */}
        <div className='flex flex-col gap-3'>
          <div className='flex flex-wrap gap-3 items-center'>
            {/* Busca */}
            <div className='relative flex-1 min-w-[200px] max-w-sm'>
              <Search className='absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none' />
              <Input
                placeholder='Buscar por cliente, N.º ou vendedor...'
                value={busca}
                onChange={(e) => {
                  setBusca(e.target.value)
                  setPage(1)
                }}
                className='pl-9'
              />
            </div>

            {/* Filtro Status */}
            <Select
              value={filtroStatus}
              onValueChange={(v) => {
                setFiltroStatus(v as StatusVenda | 'todos')
                setPage(1)
              }}
            >
              <SelectTrigger className='w-[180px]'>
                <SelectValue placeholder='Status' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='todos'>Todos os status</SelectItem>
                {(Object.entries(statusConfig) as [StatusVenda, (typeof statusConfig)[StatusVenda]][]).map(([k, v]) => (
                  <SelectItem key={k} value={k}>
                    {v.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Filtro Pagamento */}
            <Select
              value={filtroMetodo}
              onValueChange={(v) => {
                setFiltroMetodo(v as MetodoPagamento | 'todos')
                setPage(1)
              }}
            >
              <SelectTrigger className='w-[180px]'>
                <SelectValue placeholder='Pagamento' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='todos'>Todos os métodos</SelectItem>
                {(Object.entries(metodoPagamentoConfig) as [MetodoPagamento, { label: string }][]).map(([k, v]) => (
                  <SelectItem key={k} value={k}>
                    {v.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Filtro Vendedor */}
            <Select
              value={filtroVendedor}
              onValueChange={(v) => {
                setFiltroVendedor(v)
                setPage(1)
              }}
            >
              <SelectTrigger className='w-[160px]'>
                <SelectValue placeholder='Vendedor' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='todos'>Todos os vendedores</SelectItem>
                {vendedores.map((v) => (
                  <SelectItem key={v} value={v}>
                    {v}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {filtrosAtivos.length > 0 && (
              <Button
                variant='ghost'
                size='sm'
                className='text-muted-foreground hover:text-foreground'
                onClick={() => {
                  setFiltroStatus('todos')
                  setFiltroMetodo('todos')
                  setFiltroVendedor('todos')
                  setBusca('')
                }}
              >
                <X className='size-3.5 mr-1' />
                Limpar tudo
              </Button>
            )}
          </div>

          {/* Chips de filtros ativos */}
          {filtrosAtivos.length > 0 && (
            <div className='flex flex-wrap gap-2'>
              {filtrosAtivos.map((f) => (
                <button
                  key={f.key}
                  onClick={() => limparFiltro(f.key)}
                  className='inline-flex items-center gap-1.5 rounded-full bg-primary/10 text-primary px-3 py-0.5 text-xs font-medium hover:bg-primary/20 transition-colors'
                >
                  {f.label}
                  <X className='size-3' />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Tabela ── */}
        <div className='rounded-lg border overflow-hidden'>
          <div className='flex items-center justify-between px-4 py-3 border-b bg-muted/30'>
            <p className='text-sm font-medium text-muted-foreground'>
              <span className='text-foreground font-semibold'>{sorted.length}</span> venda
              {sorted.length !== 1 ? 's' : ''} encontrada{sorted.length !== 1 ? 's' : ''}
            </p>
            <div className='flex items-center gap-2 text-xs text-muted-foreground'>
              <ShoppingCart className='size-3.5' />
              Gerenciamento de Vendas
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow className='bg-muted/20 hover:bg-muted/20'>
                {(
                  [
                    { key: 'numero', label: 'N.º Pedido' },
                    { key: 'cliente', label: 'Cliente' },
                    { key: 'status', label: 'Status' },
                    { key: 'metodoPagamento', label: 'Pagamento' },
                    { key: 'total', label: 'Total' },
                    { key: 'data', label: 'Data' }
                  ] as { key: SortKey; label: string }[]
                ).map(({ key, label }) => (
                  <TableHead key={key}>
                    <button
                      className='flex items-center gap-1.5 text-xs font-semibold hover:text-foreground transition-colors'
                      onClick={() => toggleSort(key)}
                    >
                      {label}
                      <SortIcon col={key} sortKey={sortKey} sortDir={sortDir} />
                    </button>
                  </TableHead>
                ))}
                <TableHead className='text-xs font-semibold w-[110px] text-center'>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginados.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className='h-40 text-center text-muted-foreground'>
                    <div className='flex flex-col items-center gap-2'>
                      <ShoppingCart className='size-8 opacity-30' />
                      <p className='text-sm'>Nenhuma venda encontrada.</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                paginados.map((venda) => {
                  const metodo = metodoPagamentoConfig[venda.metodoPagamento]
                  return (
                    <TableRow key={venda.id} className='group'>
                      <TableCell className='font-mono text-xs text-muted-foreground'>{venda.numero}</TableCell>
                      <TableCell>
                        <div>
                          <p className='text-sm font-medium leading-tight'>{venda.cliente}</p>
                          <p className='text-xs text-muted-foreground'>{venda.vendedor}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={venda.status} />
                      </TableCell>
                      <TableCell>
                        <div className='flex items-center gap-1.5'>
                          <CreditCard className='size-3.5 text-muted-foreground shrink-0' />
                          <span className='text-sm text-muted-foreground'>{metodo.sigla}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className='text-sm font-semibold tabular-nums text-foreground'>
                          {formatarMoeda(venda.total)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className='text-sm text-muted-foreground tabular-nums whitespace-nowrap'>
                          {formatarData(venda.data, venda.hora)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className='flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity'>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant='ghost'
                                size='icon'
                                className='size-8'
                                onClick={() => abrirModal('visualizar', venda)}
                              >
                                <Eye className='size-4' />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Visualizar</TooltipContent>
                          </Tooltip>

                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant='ghost'
                                size='icon'
                                className='size-8'
                                onClick={() => abrirModal('comprovante', venda)}
                              >
                                <FileText className='size-4' />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Comprovante</TooltipContent>
                          </Tooltip>

                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant='ghost'
                                size='icon'
                                className={cn(
                                  'size-8',
                                  statusConfig[venda.status].proximosStatus.length === 0 &&
                                    'opacity-40 cursor-not-allowed'
                                )}
                                onClick={() => abrirModal('status', venda)}
                                disabled={statusConfig[venda.status].proximosStatus.length === 0}
                              >
                                <RefreshCw className='size-4' />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Atualizar status</TooltipContent>
                          </Tooltip>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>

          {/* ── Paginação ── */}
          <div className='flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t bg-muted/20'>
            <div className='flex items-center gap-2 text-xs text-muted-foreground'>
              Linhas por página:
              <Select
                value={String(pageSize)}
                onValueChange={(v) => {
                  setPageSize(Number(v))
                  setPage(1)
                }}
              >
                <SelectTrigger className='h-7 w-[70px] text-xs'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PAGE_SIZE_OPTIONS.map((n) => (
                    <SelectItem key={n} value={String(n)} className='text-xs'>
                      {n}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className='flex items-center gap-1.5 text-xs text-muted-foreground'>
              <span>
                {sorted.length === 0 ? '0' : (pagina - 1) * pageSize + 1}–{Math.min(pagina * pageSize, sorted.length)}{' '}
                de {sorted.length}
              </span>
              <div className='flex items-center gap-1 ml-2'>
                <Button
                  variant='outline'
                  size='icon'
                  className='size-7'
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={pagina === 1}
                >
                  <ChevronLeft className='size-4' />
                </Button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const start = Math.max(1, Math.min(pagina - 2, totalPages - 4))
                  const n = start + i
                  return (
                    <Button
                      key={n}
                      variant={n === pagina ? 'default' : 'outline'}
                      size='icon'
                      className='size-7 text-xs'
                      onClick={() => setPage(n)}
                    >
                      {n}
                    </Button>
                  )
                })}
                <Button
                  variant='outline'
                  size='icon'
                  className='size-7'
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={pagina === totalPages}
                >
                  <ChevronRight className='size-4' />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Modais ── */}
      <ModalVisualizar venda={modal === 'visualizar' ? vendaSelecionada : null} onClose={fecharModal} />
      <ModalComprovante venda={modal === 'comprovante' ? vendaSelecionada : null} onClose={fecharModal} />
      <ModalStatus
        venda={modal === 'status' ? vendaSelecionada : null}
        onClose={fecharModal}
        onConfirm={confirmarStatus}
      />
    </TooltipProvider>
  )
}
