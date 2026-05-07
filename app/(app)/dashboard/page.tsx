'use client'

import * as React from 'react'
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Activity
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

const kpis = [
  {
    label: 'Receita Total',
    value: 'R$ 284.590',
    change: '+12,5%',
    trend: 'up',
    sub: 'vs. mês anterior',
    icon: DollarSign,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50 dark:bg-emerald-950/30'
  },
  {
    label: 'Pedidos',
    value: '1.429',
    change: '+8,2%',
    trend: 'up',
    sub: 'este mês',
    icon: ShoppingCart,
    color: 'text-blue-600',
    bg: 'bg-blue-50 dark:bg-blue-950/30'
  },
  {
    label: 'Clientes Ativos',
    value: '3.842',
    change: '-2,1%',
    trend: 'down',
    sub: 'vs. mês anterior',
    icon: Users,
    color: 'text-violet-600',
    bg: 'bg-violet-50 dark:bg-violet-950/30'
  },
  {
    label: 'Itens em Estoque',
    value: '12.043',
    change: '+4,7%',
    trend: 'up',
    sub: 'atualizado hoje',
    icon: Package,
    color: 'text-orange-600',
    bg: 'bg-orange-50 dark:bg-orange-950/30'
  }
]

const recentOrders = [
  { id: '#4521', client: 'Mercado Alfa', value: 'R$ 8.200', status: 'Aprovado', date: 'Hoje, 14:32' },
  { id: '#4520', client: 'Distribuidora Beta', value: 'R$ 15.750', status: 'Em Análise', date: 'Hoje, 11:05' },
  { id: '#4519', client: 'Loja Gama', value: 'R$ 3.490', status: 'Aprovado', date: 'Ontem, 17:48' },
  { id: '#4518', client: 'Comércio Delta', value: 'R$ 22.100', status: 'Entregue', date: 'Ontem, 09:20' },
  { id: '#4517', client: 'Atacado Épsilon', value: 'R$ 6.880', status: 'Cancelado', date: '03/05, 16:10' }
]

const statusVariant: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  Aprovado: 'default',
  'Em Análise': 'outline',
  Entregue: 'secondary',
  Cancelado: 'destructive'
}

const stockAlerts = [
  { name: 'Produto A — SKU-001', stock: 8, max: 100, critical: true },
  { name: 'Produto B — SKU-047', stock: 23, max: 100, critical: true },
  { name: 'Produto C — SKU-112', stock: 41, max: 100, critical: false },
  { name: 'Produto D — SKU-203', stock: 55, max: 100, critical: false }
]

const topSellers = [
  { name: 'Ana Souza', sales: 'R$ 48.200', orders: 92, avatar: '' },
  { name: 'Bruno Lima', sales: 'R$ 39.750', orders: 74, avatar: '' },
  { name: 'Carla Mendes', sales: 'R$ 31.100', orders: 58, avatar: '' },
  { name: 'Diego Rocha', sales: 'R$ 27.440', orders: 51, avatar: '' }
]

export default function DashboardPage() {
  return (
    <div className='flex flex-col gap-6'>
      {/* Page header */}
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-xl font-semibold tracking-tight text-balance'>Visão Geral</h1>
          <p className='text-sm text-muted-foreground'>Maio 2026 &middot; Resumo executivo do dia</p>
        </div>
        <div className='flex items-center gap-2'>
          <Badge variant='outline' className='gap-1.5'>
            <Activity className='size-3 text-emerald-500' />
            Sistema operacional
          </Badge>
          <Button variant='outline' size='sm'>
            Exportar
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4'>
        {kpis.map((kpi) => (
          <Card key={kpi.label} className='relative overflow-hidden'>
            <CardHeader>
              <div className='flex items-center justify-between'>
                <CardDescription className='text-xs font-medium uppercase tracking-wide'>{kpi.label}</CardDescription>
                <div className={`flex items-center justify-center size-8 rounded-lg ${kpi.bg}`}>
                  <kpi.icon className={`size-4 ${kpi.color}`} />
                </div>
              </div>
            </CardHeader>
            <CardContent className='pt-0'>
              <div className='flex items-end justify-between gap-2'>
                <p className='text-2xl font-bold tracking-tight'>{kpi.value}</p>
                <div
                  className={`flex items-center gap-0.5 text-xs font-medium pb-0.5 ${kpi.trend === 'up' ? 'text-emerald-600' : 'text-destructive'}`}
                >
                  {kpi.trend === 'up' ? <ArrowUpRight className='size-3.5' /> : <ArrowDownRight className='size-3.5' />}
                  {kpi.change}
                </div>
              </div>
              <p className='text-xs text-muted-foreground mt-1'>{kpi.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Middle row */}
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-4'>
        {/* Recent orders */}
        <Card className='lg:col-span-2'>
          <CardHeader className='flex flex-row items-center justify-between pb-3'>
            <div>
              <CardTitle className='text-base'>Pedidos Recentes</CardTitle>
              <CardDescription className='text-xs'>Últimas 5 transações registradas</CardDescription>
            </div>
            <Button variant='ghost' size='sm' className='text-xs text-primary h-7 px-2'>
              Ver todos
            </Button>
          </CardHeader>
          <CardContent className='p-0'>
            <div className='divide-y divide-border'>
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className='flex items-center justify-between px-6 py-3 hover:bg-muted/40 transition-colors'
                >
                  <div className='flex items-center gap-3 min-w-0'>
                    <div className='flex flex-col min-w-0'>
                      <span className='text-sm font-medium truncate'>{order.client}</span>
                      <span className='text-xs text-muted-foreground'>
                        {order.id} &middot; {order.date}
                      </span>
                    </div>
                  </div>
                  <div className='flex items-center gap-4 shrink-0'>
                    <span className='text-sm font-semibold tabular-nums'>{order.value}</span>
                    <Badge variant={statusVariant[order.status] ?? 'outline'} className='text-xs h-5'>
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Stock alerts */}
        <Card>
          <CardHeader className='pb-3'>
            <div className='flex items-center justify-between'>
              <div>
                <CardTitle className='text-base'>Alertas de Estoque</CardTitle>
                <CardDescription className='text-xs'>Produtos com estoque baixo</CardDescription>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant='ghost' size='icon' className='size-7'>
                    <MoreHorizontal className='size-4' />
                    <span className='sr-only'>Opções</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align='end'>
                  <DropdownMenuItem>Ver estoque completo</DropdownMenuItem>
                  <DropdownMenuItem>Gerar pedido de reposição</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardHeader>
          <CardContent className='flex flex-col gap-4'>
            {stockAlerts.map((item) => (
              <div key={item.name} className='flex flex-col gap-1.5'>
                <div className='flex items-center justify-between'>
                  <span className='text-xs font-medium truncate max-w-[160px]'>{item.name}</span>
                  <span
                    className={`text-xs font-semibold tabular-nums ${item.critical ? 'text-destructive' : 'text-muted-foreground'}`}
                  >
                    {item.stock} un.
                  </span>
                </div>
                <Progress
                  value={(item.stock / item.max) * 100}
                  className={`h-1.5 ${item.critical ? '[&>div]:bg-destructive' : '[&>div]:bg-amber-500'}`}
                />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Bottom row */}
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
        {/* Top sellers */}
        <Card>
          <CardHeader className='pb-3'>
            <CardTitle className='text-base'>Top Vendedores</CardTitle>
            <CardDescription className='text-xs'>Desempenho em maio de 2026</CardDescription>
          </CardHeader>
          <CardContent className='flex flex-col gap-0'>
            {topSellers.map((seller, i) => (
              <React.Fragment key={seller.name}>
                <div className='flex items-center justify-between py-2.5'>
                  <div className='flex items-center gap-3'>
                    <span className='w-4 text-xs font-bold text-muted-foreground tabular-nums'>{i + 1}</span>
                    <Avatar className='size-8'>
                      <AvatarImage src={seller.avatar} alt={seller.name} />
                      <AvatarFallback className='text-xs'>
                        {seller.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className='flex flex-col'>
                      <span className='text-sm font-medium'>{seller.name}</span>
                      <span className='text-xs text-muted-foreground'>{seller.orders} pedidos</span>
                    </div>
                  </div>
                  <div className='flex items-center gap-2'>
                    <span className='text-sm font-semibold tabular-nums'>{seller.sales}</span>
                    {i === 0 && <TrendingUp className='size-4 text-emerald-500' />}
                    {i === topSellers.length - 1 && <TrendingDown className='size-4 text-destructive' />}
                  </div>
                </div>
                {i < topSellers.length - 1 && <Separator />}
              </React.Fragment>
            ))}
          </CardContent>
        </Card>

        {/* Quick stats */}
        <Card>
          <CardHeader className='pb-3'>
            <CardTitle className='text-base'>Resumo do Mês</CardTitle>
            <CardDescription className='text-xs'>Metas e indicadores de maio</CardDescription>
          </CardHeader>
          <CardContent className='flex flex-col gap-5'>
            {[
              { label: 'Meta de Receita', current: 284590, target: 350000, unit: 'R$' },
              { label: 'Novos Clientes', current: 148, target: 200, unit: '' },
              { label: 'Ticket Médio', current: 199, target: 250, unit: 'R$' },
              { label: 'Taxa de Conversão', current: 62, target: 80, unit: '%' }
            ].map((stat) => {
              const pct = Math.round((stat.current / stat.target) * 100)
              return (
                <div key={stat.label} className='flex flex-col gap-2'>
                  <div className='flex items-center justify-between text-xs'>
                    <span className='font-medium'>{stat.label}</span>
                    <span className='text-muted-foreground tabular-nums'>
                      {stat.unit === 'R$' && 'R$ '}
                      {stat.current.toLocaleString('pt-BR')}
                      {stat.unit === '%' && '%'}
                      {' / '}
                      {stat.unit === 'R$' && 'R$ '}
                      {stat.target.toLocaleString('pt-BR')}
                      {stat.unit === '%' && '%'}{' '}
                      <span className={`font-semibold ${pct >= 70 ? 'text-emerald-600' : 'text-amber-600'}`}>
                        ({pct}%)
                      </span>
                    </span>
                  </div>
                  <Progress
                    value={pct}
                    className={`h-2 ${pct >= 70 ? '[&>div]:bg-emerald-500' : '[&>div]:bg-amber-500'}`}
                  />
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
