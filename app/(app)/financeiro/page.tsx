'use client'

import * as React from 'react'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  AlertCircle,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Download,
  Plus,
  CalendarDays
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { cn } from '@/lib/utils'

// ─── Mock Data ────────────────────────────────────────────────────────────────

const fluxoCaixaData = [
  { mes: 'Jan', entradas: 142000, saidas: 98000, saldo: 44000 },
  { mes: 'Fev', entradas: 128000, saidas: 105000, saldo: 23000 },
  { mes: 'Mar', entradas: 165000, saidas: 112000, saldo: 53000 },
  { mes: 'Abr', entradas: 155000, saidas: 130000, saldo: 25000 },
  { mes: 'Mai', entradas: 189000, saidas: 118000, saldo: 71000 },
  { mes: 'Jun', entradas: 174000, saidas: 125000, saldo: 49000 },
  { mes: 'Jul', entradas: 210000, saidas: 142000, saldo: 68000 },
  { mes: 'Ago', entradas: 198000, saidas: 135000, saldo: 63000 },
  { mes: 'Set', entradas: 225000, saidas: 155000, saldo: 70000 },
  { mes: 'Out', entradas: 215000, saidas: 148000, saldo: 67000 },
  { mes: 'Nov', entradas: 242000, saidas: 162000, saldo: 80000 },
  { mes: 'Dez', entradas: 268000, saidas: 175000, saldo: 93000 }
]

const receitaDespesaData = [
  { mes: 'Jan', receita: 142000, despesa: 98000 },
  { mes: 'Fev', receita: 128000, despesa: 105000 },
  { mes: 'Mar', receita: 165000, despesa: 112000 },
  { mes: 'Abr', receita: 155000, despesa: 130000 },
  { mes: 'Mai', receita: 189000, despesa: 118000 },
  { mes: 'Jun', receita: 174000, despesa: 125000 }
]

const contasPagar = [
  {
    id: 'CP-001',
    fornecedor: 'Distribuidora ABC Ltda.',
    categoria: 'Mercadorias',
    emissao: '01/04/2025',
    vencimento: '10/05/2025',
    valor: 18500.0,
    status: 'pendente'
  },
  {
    id: 'CP-002',
    fornecedor: 'Energia Sul S.A.',
    categoria: 'Utilidades',
    emissao: '05/04/2025',
    vencimento: '05/05/2025',
    valor: 3240.5,
    status: 'vencido'
  },
  {
    id: 'CP-003',
    fornecedor: 'Tech Imports Ltda.',
    categoria: 'Equipamentos',
    emissao: '10/04/2025',
    vencimento: '25/05/2025',
    valor: 52000.0,
    status: 'pendente'
  },
  {
    id: 'CP-004',
    fornecedor: 'Locações Imóveis BR',
    categoria: 'Aluguel',
    emissao: '01/04/2025',
    vencimento: '01/05/2025',
    valor: 7800.0,
    status: 'pago'
  },
  {
    id: 'CP-005',
    fornecedor: 'Transportes Rápidos ME',
    categoria: 'Logística',
    emissao: '12/04/2025',
    vencimento: '12/05/2025',
    valor: 4350.75,
    status: 'pendente'
  },
  {
    id: 'CP-006',
    fornecedor: 'Marketing Digital Pro',
    categoria: 'Marketing',
    emissao: '15/04/2025',
    vencimento: '30/04/2025',
    valor: 6500.0,
    status: 'vencido'
  },
  {
    id: 'CP-007',
    fornecedor: 'Assessoria Jurídica',
    categoria: 'Serviços',
    emissao: '20/04/2025',
    vencimento: '20/05/2025',
    valor: 3800.0,
    status: 'pago'
  }
]

const contasReceber = [
  {
    id: 'CR-001',
    cliente: 'Supermercados Norte S.A.',
    documento: 'NF-004521',
    emissao: '03/04/2025',
    vencimento: '03/05/2025',
    valor: 34800.0,
    status: 'pendente'
  },
  {
    id: 'CR-002',
    cliente: 'Restaurante Bom Sabor',
    documento: 'NF-004498',
    emissao: '28/03/2025',
    vencimento: '28/04/2025',
    valor: 8650.5,
    status: 'vencido'
  },
  {
    id: 'CR-003',
    cliente: 'Atacado Central Ltda.',
    documento: 'NF-004512',
    emissao: '05/04/2025',
    vencimento: '20/05/2025',
    valor: 61200.0,
    status: 'pendente'
  },
  {
    id: 'CR-004',
    cliente: 'Padaria e Confeitaria Flor',
    documento: 'NF-004489',
    emissao: '25/03/2025',
    vencimento: '25/04/2025',
    valor: 2340.0,
    status: 'recebido'
  },
  {
    id: 'CR-005',
    cliente: 'Mercearia do João ME',
    documento: 'NF-004530',
    emissao: '08/04/2025',
    vencimento: '08/05/2025',
    valor: 5890.25,
    status: 'pendente'
  },
  {
    id: 'CR-006',
    cliente: 'Hipermercado Sul',
    documento: 'NF-004476',
    emissao: '20/03/2025',
    vencimento: '20/04/2025',
    valor: 92000.0,
    status: 'recebido'
  },
  {
    id: 'CR-007',
    cliente: 'Conveniência Noturna',
    documento: 'NF-004455',
    emissao: '15/03/2025',
    vencimento: '15/04/2025',
    valor: 1820.0,
    status: 'vencido'
  }
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatCurrency(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function formatCurrencyShort(value: number) {
  if (value >= 1_000_000) return `R$ ${(value / 1_000_000).toFixed(1)}M`
  if (value >= 1_000) return `R$ ${(value / 1_000).toFixed(0)}K`
  return formatCurrency(value)
}

type StatusPagar = 'pendente' | 'vencido' | 'pago'
type StatusReceber = 'pendente' | 'vencido' | 'recebido'

const statusConfigPagar: Record<StatusPagar, { label: string; className: string; icon: React.ElementType }> = {
  pendente: {
    label: 'Pendente',
    className: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20',
    icon: Clock
  },
  vencido: {
    label: 'Vencido',
    className: 'bg-destructive/10 text-destructive border-destructive/20',
    icon: AlertCircle
  },
  pago: {
    label: 'Pago',
    className: 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20',
    icon: CheckCircle2
  }
}

const statusConfigReceber: Record<StatusReceber, { label: string; className: string; icon: React.ElementType }> = {
  pendente: {
    label: 'Pendente',
    className: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20',
    icon: Clock
  },
  vencido: {
    label: 'Vencido',
    className: 'bg-destructive/10 text-destructive border-destructive/20',
    icon: AlertCircle
  },
  recebido: {
    label: 'Recebido',
    className: 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20',
    icon: CheckCircle2
  }
}

// ─── Sub-components ───────────────────────────────────────────────────────────

interface KpiCardProps {
  title: string
  value: string
  sub: string
  trend: 'up' | 'down' | 'neutral'
  trendValue: string
  icon: React.ElementType
  accentClass: string
}

function KpiCard({ title, value, sub, trend, trendValue, icon: Icon, accentClass }: KpiCardProps) {
  const TrendIcon = trend === 'up' ? ArrowUpRight : trend === 'down' ? ArrowDownRight : null
  const trendColor =
    trend === 'up'
      ? 'text-green-600 dark:text-green-400'
      : trend === 'down'
        ? 'text-destructive'
        : 'text-muted-foreground'

  return (
    <Card>
      <CardContent>
        <div className='flex items-start justify-between gap-4'>
          <div className='flex flex-col gap-1 min-w-0'>
            <p className='text-sm text-muted-foreground truncate'>{title}</p>
            <p className='text-2xl font-bold tracking-tight text-balance'>{value}</p>
            <div className={cn('flex items-center gap-1 text-xs font-medium', trendColor)}>
              {TrendIcon && <TrendIcon className='size-3.5 shrink-0' />}
              <span>{trendValue}</span>
              <span className='text-muted-foreground font-normal'>{sub}</span>
            </div>
          </div>
          <div className={cn('flex items-center justify-center size-10 rounded-lg shrink-0', accentClass)}>
            <Icon className='size-5' />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface CustomTooltipProps {
  active?: boolean
  payload?: { name: string; value: number; color: string }[]
  label?: string
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null
  return (
    <div className='rounded-lg border bg-popover p-3 shadow-md text-sm'>
      <p className='font-medium text-foreground mb-2'>{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className='flex items-center gap-2 text-muted-foreground'>
          <span className='size-2 rounded-full shrink-0' style={{ background: entry.color }} />
          <span className='capitalize'>{entry.name}:</span>
          <span className='font-semibold text-foreground'>{formatCurrencyShort(entry.value)}</span>
        </div>
      ))}
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function FinanceiroPage() {
  const [periodoFluxo, setPeriodoFluxo] = React.useState('12m')
  const [filtroStatusPagar, setFiltroStatusPagar] = React.useState<string>('todos')
  const [filtroStatusReceber, setFiltroStatusReceber] = React.useState<string>('todos')

  const totalPagar = contasPagar.reduce((s, c) => s + c.valor, 0)
  const totalReceber = contasReceber.reduce((s, c) => s + c.valor, 0)
  const vencidosPagar = contasPagar.filter((c) => c.status === 'vencido').reduce((s, c) => s + c.valor, 0)
  const vencidosReceber = contasReceber.filter((c) => c.status === 'vencido').reduce((s, c) => s + c.valor, 0)

  const pagarFiltrado =
    filtroStatusPagar === 'todos' ? contasPagar : contasPagar.filter((c) => c.status === filtroStatusPagar)

  const receberFiltrado =
    filtroStatusReceber === 'todos' ? contasReceber : contasReceber.filter((c) => c.status === filtroStatusReceber)

  const categoriasPagar = [
    { nome: 'Mercadorias', valor: 18500, total: totalPagar },
    { nome: 'Equipamentos', valor: 52000, total: totalPagar },
    { nome: 'Serviços', valor: 14650, total: totalPagar },
    { nome: 'Utilidades', valor: 11040, total: totalPagar }
  ]

  return (
    <div className='flex flex-col gap-6'>
      {/* Header */}
      <div className='flex items-start justify-between gap-4 flex-wrap'>
        <div>
          <h1 className='text-2xl font-bold tracking-tight text-balance'>Financeiro</h1>
          <p className='text-sm text-muted-foreground mt-0.5'>Visão consolidada das finanças da empresa — Maio 2025</p>
        </div>
        <div className='flex items-center gap-2 shrink-0'>
          <Button variant='outline' size='sm' className='gap-2'>
            <CalendarDays className='size-4' />
            Mai 2025
          </Button>
          <Button variant='outline' size='sm' className='gap-2'>
            <Download className='size-4' />
            Exportar
          </Button>
          <Button size='sm' className='gap-2'>
            <Plus className='size-4' />
            Novo Lançamento
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4'>
        <KpiCard
          title='Saldo em Caixa'
          value='R$ 248.300'
          sub='vs. mês anterior'
          trend='up'
          trendValue='+12,4%'
          icon={DollarSign}
          accentClass='bg-primary/10 text-primary'
        />
        <KpiCard
          title='A Receber (mês)'
          value={formatCurrencyShort(totalReceber)}
          sub='em aberto'
          trend='up'
          trendValue={`${contasReceber.filter((c) => c.status === 'pendente').length} títulos`}
          icon={TrendingUp}
          accentClass='bg-green-500/10 text-green-600 dark:text-green-400'
        />
        <KpiCard
          title='A Pagar (mês)'
          value={formatCurrencyShort(totalPagar)}
          sub='em aberto'
          trend='down'
          trendValue={`${contasPagar.filter((c) => c.status === 'pendente').length} títulos`}
          icon={TrendingDown}
          accentClass='bg-orange-500/10 text-orange-600 dark:text-orange-400'
        />
        <KpiCard
          title='Vencidos'
          value={formatCurrencyShort(vencidosPagar + vencidosReceber)}
          sub='requer atenção'
          trend='down'
          trendValue={`${contasPagar.filter((c) => c.status === 'vencido').length + contasReceber.filter((c) => c.status === 'vencido').length} títulos`}
          icon={AlertCircle}
          accentClass='bg-destructive/10 text-destructive'
        />
      </div>

      {/* Charts row */}
      <div className='grid grid-cols-1 xl:grid-cols-3 gap-4'>
        {/* Fluxo de Caixa */}
        <Card className='xl:col-span-2'>
          <CardHeader className='pb-4'>
            <div className='flex items-start justify-between gap-2'>
              <div>
                <CardTitle className='text-base'>Fluxo de Caixa</CardTitle>
                <CardDescription>Entradas, saídas e saldo acumulado</CardDescription>
              </div>
              <Select value={periodoFluxo} onValueChange={setPeriodoFluxo}>
                <SelectTrigger className='w-28 h-8 text-xs'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='6m'>6 meses</SelectItem>
                  <SelectItem value='12m'>12 meses</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width='100%' height={380}>
              <AreaChart
                data={periodoFluxo === '6m' ? fluxoCaixaData.slice(-6) : fluxoCaixaData}
                margin={{ top: 4, right: 4, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id='entradas' x1='0' y1='0' x2='0' y2='1'>
                    <stop offset='5%' stopColor='var(--chart-3)' stopOpacity={0.2} />
                    <stop offset='95%' stopColor='var(--chart-3)' stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id='saidas' x1='0' y1='0' x2='0' y2='1'>
                    <stop offset='5%' stopColor='var(--chart-5)' stopOpacity={0.2} />
                    <stop offset='95%' stopColor='var(--chart-5)' stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id='saldo' x1='0' y1='0' x2='0' y2='1'>
                    <stop offset='5%' stopColor='var(--chart-1)' stopOpacity={0.3} />
                    <stop offset='95%' stopColor='var(--chart-1)' stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray='3 3' stroke='var(--border)' />
                <XAxis
                  dataKey='mes'
                  tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tickFormatter={(v) => `${v / 1000}K`}
                  tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
                  axisLine={false}
                  tickLine={false}
                  width={40}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: 12 }}
                  formatter={(v) => <span className='capitalize text-muted-foreground'>{v}</span>}
                />
                <Area
                  type='monotone'
                  dataKey='entradas'
                  name='Entradas'
                  stroke='var(--chart-3)'
                  fill='url(#entradas)'
                  strokeWidth={1}
                  dot={false}
                />
                <Area
                  type='monotone'
                  dataKey='saidas'
                  name='Saídas'
                  stroke='var(--chart-5)'
                  fill='url(#saidas)'
                  strokeWidth={1}
                  dot={false}
                />
                <Area
                  type='monotone'
                  dataKey='saldo'
                  name='Saldo'
                  stroke='var(--chart-1)'
                  fill='url(#saldo)'
                  strokeWidth={1}
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Receita vs Despesa + Composição A Pagar */}
        <div className='flex flex-col gap-4'>
          <Card>
            <CardHeader className='pb-3'>
              <CardTitle className='text-base'>Receita vs. Despesa</CardTitle>
              <CardDescription>Últimos 6 meses</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width='100%' height={140}>
                <BarChart data={receitaDespesaData} barSize={10} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray='3 3' stroke='var(--border)' vertical={false} />
                  <XAxis
                    dataKey='mes'
                    tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${v / 1000}K`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey='receita' name='Receita' fill='var(--chart-3)' radius={[3, 3, 0, 0]} />
                  <Bar dataKey='despesa' name='Despesa' fill='var(--chart-5)' radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className='flex-1'>
            <CardHeader className='pb-3'>
              <CardTitle className='text-base'>Composição A Pagar</CardTitle>
              <CardDescription>Por categoria</CardDescription>
            </CardHeader>
            <CardContent>
              <div className='flex flex-col gap-3'>
                {categoriasPagar.map((cat) => (
                  <div key={cat.nome} className='flex flex-col gap-1'>
                    <div className='flex justify-between text-xs'>
                      <span className='text-muted-foreground'>{cat.nome}</span>
                      <span className='font-medium tabular-nums'>{formatCurrencyShort(cat.valor)}</span>
                    </div>
                    <Progress value={(cat.valor / cat.total) * 100} className='h-1.5' />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Tables */}
      <Tabs defaultValue='pagar' className='flex flex-col gap-0'>
        <div className='flex items-center justify-between gap-4 flex-wrap mb-4'>
          <TabsList className='h-9'>
            <TabsTrigger value='pagar' className='text-sm'>
              Contas a Pagar
              <Badge variant='secondary' className='ml-2 text-xs h-5 min-w-5 px-1'>
                {contasPagar.filter((c) => c.status !== 'pago').length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value='receber' className='text-sm'>
              Contas a Receber
              <Badge variant='secondary' className='ml-2 text-xs h-5 min-w-5 px-1'>
                {contasReceber.filter((c) => c.status !== 'recebido').length}
              </Badge>
            </TabsTrigger>
          </TabsList>

          <div className='flex items-center gap-2'>
            <TabsContent value='pagar' className='m-0 p-0'>
              <Select value={filtroStatusPagar} onValueChange={setFiltroStatusPagar}>
                <SelectTrigger className='h-8 w-36 text-xs gap-1.5'>
                  <Filter className='size-3 text-muted-foreground' />
                  <SelectValue placeholder='Status' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='todos'>Todos</SelectItem>
                  <SelectItem value='pendente'>Pendente</SelectItem>
                  <SelectItem value='vencido'>Vencido</SelectItem>
                  <SelectItem value='pago'>Pago</SelectItem>
                </SelectContent>
              </Select>
            </TabsContent>
            <TabsContent value='receber' className='m-0 p-0'>
              <Select value={filtroStatusReceber} onValueChange={setFiltroStatusReceber}>
                <SelectTrigger className='h-8 w-36 text-xs gap-1.5'>
                  <Filter className='size-3 text-muted-foreground' />
                  <SelectValue placeholder='Status' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='todos'>Todos</SelectItem>
                  <SelectItem value='pendente'>Pendente</SelectItem>
                  <SelectItem value='vencido'>Vencido</SelectItem>
                  <SelectItem value='recebido'>Recebido</SelectItem>
                </SelectContent>
              </Select>
            </TabsContent>
          </div>
        </div>

        {/* Contas a Pagar */}
        <TabsContent value='pagar' className='m-0'>
          <Card>
            <CardContent className='p-0'>
              <Table>
                <TableHeader>
                  <TableRow className='hover:bg-transparent'>
                    <TableHead className='w-24'>Cód.</TableHead>
                    <TableHead>Fornecedor</TableHead>
                    <TableHead className='hidden md:table-cell'>Categoria</TableHead>
                    <TableHead className='hidden lg:table-cell'>Emissão</TableHead>
                    <TableHead>Vencimento</TableHead>
                    <TableHead className='text-right'>Valor</TableHead>
                    <TableHead className='text-center'>Status</TableHead>
                    <TableHead className='w-10' />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pagarFiltrado.map((conta) => {
                    const cfg = statusConfigPagar[conta.status as StatusPagar]
                    const StatusIcon = cfg.icon
                    return (
                      <TableRow key={conta.id} className='group'>
                        <TableCell className='font-mono text-xs text-muted-foreground'>{conta.id}</TableCell>
                        <TableCell className='font-medium text-sm'>{conta.fornecedor}</TableCell>
                        <TableCell className='hidden md:table-cell text-sm text-muted-foreground'>
                          {conta.categoria}
                        </TableCell>
                        <TableCell className='hidden lg:table-cell text-sm text-muted-foreground tabular-nums'>
                          {conta.emissao}
                        </TableCell>
                        <TableCell
                          className={cn(
                            'text-sm tabular-nums',
                            conta.status === 'vencido' && 'text-destructive font-medium'
                          )}
                        >
                          {conta.vencimento}
                        </TableCell>
                        <TableCell className='text-right font-semibold tabular-nums text-sm'>
                          {formatCurrency(conta.valor)}
                        </TableCell>
                        <TableCell className='text-center'>
                          <Badge variant='outline' className={cn('gap-1 text-xs font-medium', cfg.className)}>
                            <StatusIcon className='size-3' />
                            {cfg.label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant='ghost'
                            size='icon'
                            className='size-7 opacity-0 group-hover:opacity-100 transition-opacity'
                          >
                            <span className='sr-only'>Ações</span>
                            <svg
                              width='14'
                              height='14'
                              viewBox='0 0 15 15'
                              fill='none'
                              xmlns='http://www.w3.org/2000/svg'
                            >
                              <path
                                d='M3.625 7.5a1.125 1.125 0 1 1-2.25 0 1.125 1.125 0 0 1 2.25 0Zm5 0a1.125 1.125 0 1 1-2.25 0 1.125 1.125 0 0 1 2.25 0Zm5 0a1.125 1.125 0 1 1-2.25 0 1.125 1.125 0 0 1 2.25 0Z'
                                fill='currentColor'
                              />
                            </svg>
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
            <Separator />
            <div className='flex items-center justify-between px-4 py-3 text-sm'>
              <span className='text-muted-foreground'>{pagarFiltrado.length} registro(s)</span>
              <div className='flex items-center gap-4'>
                <span className='text-muted-foreground'>Total filtrado</span>
                <span className='font-bold tabular-nums'>
                  {formatCurrency(pagarFiltrado.reduce((s, c) => s + c.valor, 0))}
                </span>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Contas a Receber */}
        <TabsContent value='receber' className='m-0'>
          <Card>
            <CardContent className='p-0'>
              <Table>
                <TableHeader>
                  <TableRow className='hover:bg-transparent'>
                    <TableHead className='w-24'>Cód.</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead className='hidden md:table-cell'>Documento</TableHead>
                    <TableHead className='hidden lg:table-cell'>Emissão</TableHead>
                    <TableHead>Vencimento</TableHead>
                    <TableHead className='text-right'>Valor</TableHead>
                    <TableHead className='text-center'>Status</TableHead>
                    <TableHead className='w-10' />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {receberFiltrado.map((conta) => {
                    const cfg = statusConfigReceber[conta.status as StatusReceber]
                    const StatusIcon = cfg.icon
                    return (
                      <TableRow key={conta.id} className='group'>
                        <TableCell className='font-mono text-xs text-muted-foreground'>{conta.id}</TableCell>
                        <TableCell className='font-medium text-sm'>{conta.cliente}</TableCell>
                        <TableCell className='hidden md:table-cell font-mono text-xs text-muted-foreground'>
                          {conta.documento}
                        </TableCell>
                        <TableCell className='hidden lg:table-cell text-sm text-muted-foreground tabular-nums'>
                          {conta.emissao}
                        </TableCell>
                        <TableCell
                          className={cn(
                            'text-sm tabular-nums',
                            conta.status === 'vencido' && 'text-destructive font-medium'
                          )}
                        >
                          {conta.vencimento}
                        </TableCell>
                        <TableCell className='text-right font-semibold tabular-nums text-sm'>
                          {formatCurrency(conta.valor)}
                        </TableCell>
                        <TableCell className='text-center'>
                          <Badge variant='outline' className={cn('gap-1 text-xs font-medium', cfg.className)}>
                            <StatusIcon className='size-3' />
                            {cfg.label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant='ghost'
                            size='icon'
                            className='size-7 opacity-0 group-hover:opacity-100 transition-opacity'
                          >
                            <span className='sr-only'>Ações</span>
                            <svg
                              width='14'
                              height='14'
                              viewBox='0 0 15 15'
                              fill='none'
                              xmlns='http://www.w3.org/2000/svg'
                            >
                              <path
                                d='M3.625 7.5a1.125 1.125 0 1 1-2.25 0 1.125 1.125 0 0 1 2.25 0Zm5 0a1.125 1.125 0 1 1-2.25 0 1.125 1.125 0 0 1 2.25 0Zm5 0a1.125 1.125 0 1 1-2.25 0 1.125 1.125 0 0 1 2.25 0Z'
                                fill='currentColor'
                              />
                            </svg>
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
            <Separator />
            <div className='flex items-center justify-between px-4 py-3 text-sm'>
              <span className='text-muted-foreground'>{receberFiltrado.length} registro(s)</span>
              <div className='flex items-center gap-4'>
                <span className='text-muted-foreground'>Total filtrado</span>
                <span className='font-bold tabular-nums'>
                  {formatCurrency(receberFiltrado.reduce((s, c) => s + c.valor, 0))}
                </span>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
