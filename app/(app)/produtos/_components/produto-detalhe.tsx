"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  Pencil,
  Trash2,
  Package,
  Tag,
  Truck,
  BarChart2,
  CalendarDays,
  Info,
  AlertTriangle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Progress } from "@/components/ui/progress"
import { formatCurrency, statusConfig, type Produto } from "@/lib/produtos-data"

interface ProdutoDetalheProps {
  produto: Produto
}

function InfoRow({ label, value, mono }: { label: string; value: React.ReactNode; mono?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <span className="text-sm text-muted-foreground shrink-0">{label}</span>
      <span className={`text-sm font-medium text-right ${mono ? "font-mono" : ""}`}>{value}</span>
    </div>
  )
}

export function ProdutoDetalhe({ produto }: ProdutoDetalheProps) {
  const router = useRouter()
  const [excluirOpen, setExcluirOpen] = React.useState(false)

  const sc = statusConfig[produto.status]
  const margem =
    produto.preco > 0 && produto.precoCusto > 0
      ? (((produto.preco - produto.precoCusto) / produto.preco) * 100).toFixed(1)
      : null

  const estoquePercent =
    produto.estoqueMinimo > 0
      ? Math.min(100, Math.round((produto.estoque / (produto.estoqueMinimo * 3)) * 100))
      : produto.estoque > 0 ? 80 : 0

  const estoqueCritico = produto.estoque === 0
  const estoqueBaixo = produto.estoque > 0 && produto.estoque <= produto.estoqueMinimo

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-start gap-4">
        <Button
          variant="outline"
          size="icon"
          className="size-9 shrink-0 mt-0.5"
          onClick={() => router.back()}
          aria-label="Voltar"
        >
          <ArrowLeft className="size-4" />
        </Button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-semibold tracking-tight text-balance leading-tight">{produto.nome}</h1>
            <Badge variant={sc.variant} className="text-xs">{sc.label}</Badge>
          </div>
          <p className="text-sm text-muted-foreground mt-0.5 font-mono">{produto.sku}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" asChild>
            <Link href={`/produtos/${produto.id}/editar`}>
              <Pencil className="size-4" />
              Editar
            </Link>
          </Button>
          <Button
            variant="outline"
            className="text-destructive border-destructive/30 hover:bg-destructive/10 hover:text-destructive"
            onClick={() => setExcluirOpen(true)}
          >
            <Trash2 className="size-4" />
            Excluir
          </Button>
        </div>
      </div>

      {/* Alerta de estoque */}
      {(estoqueCritico || estoqueBaixo) && (
        <div className={`flex items-start gap-3 p-3.5 rounded-lg border ${
          estoqueCritico
            ? "bg-destructive/10 border-destructive/30 text-destructive"
            : "bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-400"
        }`}>
          <AlertTriangle className="size-4 mt-0.5 shrink-0" />
          <p className="text-sm font-medium">
            {estoqueCritico
              ? "Produto sem estoque. Realize um pedido de reposição."
              : `Estoque abaixo do mínimo (mínimo: ${produto.estoqueMinimo} ${produto.unidade}).`}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Coluna principal */}
        <div className="lg:col-span-2 flex flex-col gap-6">

          {/* Sobre o produto */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Info className="size-4 text-muted-foreground" />
                Sobre o Produto
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              {produto.descricao ? (
                <p className="text-sm text-muted-foreground leading-relaxed">{produto.descricao}</p>
              ) : (
                <p className="text-sm text-muted-foreground italic">Sem descrição cadastrada.</p>
              )}
              <Separator />
              <div className="divide-y divide-border">
                <InfoRow label="Código de Barras" value={produto.codigoBarras || "—"} mono />
                <InfoRow label="Subcategoria" value={produto.subcategoria || "—"} />
                <InfoRow label="Unidade de medida" value={produto.unidade} />
              </div>
            </CardContent>
          </Card>

          {/* Precificação */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Tag className="size-4 text-muted-foreground" />
                Precificação
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="flex flex-col gap-1 p-3 rounded-lg bg-muted/40">
                  <span className="text-xs text-muted-foreground">Preço de Venda</span>
                  <span className="text-lg font-semibold">{formatCurrency(produto.preco)}</span>
                </div>
                <div className="flex flex-col gap-1 p-3 rounded-lg bg-muted/40">
                  <span className="text-xs text-muted-foreground">Preço de Custo</span>
                  <span className="text-lg font-semibold">{formatCurrency(produto.precoCusto)}</span>
                </div>
                <div className="flex flex-col gap-1 p-3 rounded-lg bg-muted/40">
                  <span className="text-xs text-muted-foreground">Margem</span>
                  <span className={`text-lg font-semibold ${margem && parseFloat(margem) < 20 ? "text-amber-600 dark:text-amber-400" : "text-green-600 dark:text-green-400"}`}>
                    {margem ? `${margem}%` : "—"}
                  </span>
                </div>
              </div>
              <div className="divide-y divide-border">
                <InfoRow
                  label="Lucro por unidade"
                  value={
                    produto.precoCusto > 0
                      ? formatCurrency(produto.preco - produto.precoCusto)
                      : "—"
                  }
                />
              </div>
            </CardContent>
          </Card>

          {/* Estoque */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <BarChart2 className="size-4 text-muted-foreground" />
                Estoque
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-end justify-between gap-2">
                <div>
                  <p className="text-3xl font-bold">
                    {produto.estoque}
                    <span className="text-base font-normal text-muted-foreground ml-1">{produto.unidade}</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Mínimo recomendado: {produto.estoqueMinimo} {produto.unidade}
                  </p>
                </div>
                <Badge
                  variant={estoqueCritico ? "destructive" : estoqueBaixo ? "outline" : "secondary"}
                  className={estoqueBaixo && !estoqueCritico ? "border-amber-400 text-amber-600 dark:text-amber-400" : ""}
                >
                  {estoqueCritico ? "Sem estoque" : estoqueBaixo ? "Estoque baixo" : "Normal"}
                </Badge>
              </div>
              <Progress
                value={estoquePercent}
                className={`h-2 ${estoqueCritico ? "[&>div]:bg-destructive" : estoqueBaixo ? "[&>div]:bg-amber-500" : "[&>div]:bg-primary"}`}
              />
            </CardContent>
          </Card>

          {/* Logística */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Package className="size-4 text-muted-foreground" />
                Dimensões e Peso
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="divide-y divide-border">
                <InfoRow label="Peso" value={produto.peso ? `${produto.peso} kg` : "—"} />
                <InfoRow label="Dimensões" value={produto.dimensoes || "—"} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Coluna lateral */}
        <div className="flex flex-col gap-6">
          {/* Imagem / placeholder */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-center w-full aspect-square rounded-lg bg-muted/50 border-2 border-dashed border-border">
                <div className="flex flex-col items-center gap-2 text-muted-foreground/50">
                  <Package className="size-12" />
                  <span className="text-xs">Sem imagem</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Fornecedor */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Truck className="size-4 text-muted-foreground" />
                Fornecedor
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm font-medium">{produto.fornecedor}</p>
              <p className="text-xs text-muted-foreground mt-0.5">ID: {produto.fornecedorId}</p>
            </CardContent>
          </Card>

          {/* Categorização */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Tag className="size-4 text-muted-foreground" />
                Categorização
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">{produto.categoria}</Badge>
                {produto.subcategoria && (
                  <Badge variant="secondary" className="text-xs">{produto.subcategoria}</Badge>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Datas */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <CalendarDays className="size-4 text-muted-foreground" />
                Histórico
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="divide-y divide-border">
                <InfoRow
                  label="Criado em"
                  value={new Date(produto.criadoEm).toLocaleDateString("pt-BR")}
                />
                <InfoRow
                  label="Atualizado em"
                  value={new Date(produto.atualizadoEm).toLocaleDateString("pt-BR")}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Modal exclusão */}
      <AlertDialog open={excluirOpen} onOpenChange={setExcluirOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir o produto{" "}
              <strong className="text-foreground">{produto.nome}</strong>?
              Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => router.push("/produtos")}
            >
              Excluir produto
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
