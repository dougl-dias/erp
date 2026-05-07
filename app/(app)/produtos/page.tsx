"use client"

import * as React from "react"
import Link from "next/link"
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Package,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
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
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import {
  produtosMock,
  statusConfig,
  categorias,
  formatCurrency,
  type Produto,
  type ProdutoStatus,
} from "@/lib/produtos-data"

type SortKey = keyof Pick<Produto, "nome" | "sku" | "categoria" | "preco" | "estoque" | "status">
type SortDir = "asc" | "desc"

const PAGE_SIZE_OPTIONS = [10, 20, 50]

function EstoqueIndicator({ estoque, estoqueMinimo }: { estoque: number; estoqueMinimo: number }) {
  if (estoque === 0)
    return <span className="text-destructive font-medium">Sem estoque</span>
  if (estoque <= estoqueMinimo)
    return (
      <span className="text-amber-600 dark:text-amber-400 font-medium">
        {estoque} <span className="text-muted-foreground font-normal text-xs">(baixo)</span>
      </span>
    )
  return <span>{estoque}</span>
}

export default function ProdutosPage() {
  const [busca, setBusca] = React.useState("")
  const [filtroCategoria, setFiltroCategoria] = React.useState("todas")
  const [filtroStatus, setFiltroStatus] = React.useState<"todos" | ProdutoStatus>("todos")
  const [filtroFornecedor, setFiltroFornecedor] = React.useState("todos")
  const [sortKey, setSortKey] = React.useState<SortKey>("nome")
  const [sortDir, setSortDir] = React.useState<SortDir>("asc")
  const [page, setPage] = React.useState(1)
  const [pageSize, setPageSize] = React.useState(10)
  const [excluirId, setExcluirId] = React.useState<string | null>(null)

  // Filtros ativos
  const filtrosAtivos = [
    filtroCategoria !== "todas" && { key: "categoria", label: `Categoria: ${filtroCategoria}` },
    filtroStatus !== "todos" && { key: "status", label: `Status: ${statusConfig[filtroStatus as ProdutoStatus]?.label}` },
    filtroFornecedor !== "todos" && { key: "fornecedor", label: `Fornecedor: ${filtroFornecedor}` },
  ].filter(Boolean) as { key: string; label: string }[]

  function limparFiltro(key: string) {
    if (key === "categoria") setFiltroCategoria("todas")
    if (key === "status") setFiltroStatus("todos")
    if (key === "fornecedor") setFiltroFornecedor("todos")
  }

  // Filtragem
  const filtrados = React.useMemo(() => {
    return produtosMock.filter((p) => {
      const termoMatch =
        busca === "" ||
        p.nome.toLowerCase().includes(busca.toLowerCase()) ||
        p.sku.toLowerCase().includes(busca.toLowerCase()) ||
        p.fornecedor.toLowerCase().includes(busca.toLowerCase()) ||
        p.codigoBarras.includes(busca)
      const catMatch = filtroCategoria === "todas" || p.categoria === filtroCategoria
      const statMatch = filtroStatus === "todos" || p.status === filtroStatus
      const fornMatch = filtroFornecedor === "todos" || p.fornecedor === filtroFornecedor
      return termoMatch && catMatch && statMatch && fornMatch
    })
  }, [busca, filtroCategoria, filtroStatus, filtroFornecedor])

  // Ordenação
  const sorted = React.useMemo(() => {
    return [...filtrados].sort((a, b) => {
      const va = a[sortKey]
      const vb = b[sortKey]
      const cmp = typeof va === "string" ? va.localeCompare(vb as string) : (va as number) - (vb as number)
      return sortDir === "asc" ? cmp : -cmp
    })
  }, [filtrados, sortKey, sortDir])

  // Paginação
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const pagina = Math.min(page, totalPages)
  const paginados = sorted.slice((pagina - 1) * pageSize, pagina * pageSize)

  React.useEffect(() => { setPage(1) }, [busca, filtroCategoria, filtroStatus, filtroFornecedor, pageSize])

  function handleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"))
    else { setSortKey(key); setSortDir("asc") }
  }

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col) return <ArrowUpDown className="size-3.5 text-muted-foreground/60" />
    return sortDir === "asc"
      ? <ArrowUp className="size-3.5 text-primary" />
      : <ArrowDown className="size-3.5 text-primary" />
  }

  const fornecedoresUnicos = [...new Set(produtosMock.map((p) => p.fornecedor))].sort()

  const produtoParaExcluir = produtosMock.find((p) => p.id === excluirId)

  return (
    <TooltipProvider delayDuration={0}>
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-balance">Produtos</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {filtrados.length} {filtrados.length === 1 ? "produto encontrado" : "produtos encontrados"} de {produtosMock.length} total
            </p>
          </div>
          <Button asChild>
            <Link href="/produtos/novo">
              <Plus className="size-4" />
              Novo Produto
            </Link>
          </Button>
        </div>

        {/* Filtros e busca */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              <Input
                placeholder="Buscar por nome, SKU, fornecedor ou código de barras..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Select value={filtroCategoria} onValueChange={setFiltroCategoria}>
                <SelectTrigger className="w-[160px]">
                  <Filter className="size-4 text-muted-foreground mr-1" />
                  <SelectValue placeholder="Categoria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas as categorias</SelectItem>
                  {categorias.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={filtroStatus} onValueChange={(v) => setFiltroStatus(v as "todos" | ProdutoStatus)}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos os status</SelectItem>
                  {(Object.keys(statusConfig) as ProdutoStatus[]).map((s) => (
                    <SelectItem key={s} value={s}>{statusConfig[s].label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={filtroFornecedor} onValueChange={setFiltroFornecedor}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Fornecedor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos os fornecedores</SelectItem>
                  {fornecedoresUnicos.map((f) => (
                    <SelectItem key={f} value={f}>{f}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Chips de filtros ativos */}
          {filtrosAtivos.length > 0 && (
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-xs text-muted-foreground">Filtros ativos:</span>
              {filtrosAtivos.map((f) => (
                <Badge
                  key={f.key}
                  variant="secondary"
                  className="gap-1 pl-2 pr-1 cursor-pointer hover:bg-muted"
                  onClick={() => limparFiltro(f.key)}
                >
                  {f.label}
                  <X className="size-3" />
                </Badge>
              ))}
              <Button
                variant="ghost"
                size="sm"
                className="h-6 text-xs text-muted-foreground hover:text-foreground px-2"
                onClick={() => { setFiltroCategoria("todas"); setFiltroStatus("todos"); setFiltroFornecedor("todos") }}
              >
                Limpar tudo
              </Button>
            </div>
          )}
        </div>

        {/* Tabela */}
        <div className="rounded-lg border bg-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead className="w-[110px]">
                  <button
                    className="flex items-center gap-1.5 font-medium text-foreground hover:text-primary transition-colors"
                    onClick={() => handleSort("sku")}
                  >
                    SKU <SortIcon col="sku" />
                  </button>
                </TableHead>
                <TableHead>
                  <button
                    className="flex items-center gap-1.5 font-medium text-foreground hover:text-primary transition-colors"
                    onClick={() => handleSort("nome")}
                  >
                    Produto <SortIcon col="nome" />
                  </button>
                </TableHead>
                <TableHead className="hidden lg:table-cell">
                  <button
                    className="flex items-center gap-1.5 font-medium text-foreground hover:text-primary transition-colors"
                    onClick={() => handleSort("categoria")}
                  >
                    Categoria <SortIcon col="categoria" />
                  </button>
                </TableHead>
                <TableHead className="hidden md:table-cell">
                  <button
                    className="flex items-center gap-1.5 font-medium text-foreground hover:text-primary transition-colors"
                    onClick={() => handleSort("preco")}
                  >
                    Preço <SortIcon col="preco" />
                  </button>
                </TableHead>
                <TableHead className="hidden md:table-cell">
                  <button
                    className="flex items-center gap-1.5 font-medium text-foreground hover:text-primary transition-colors"
                    onClick={() => handleSort("estoque")}
                  >
                    Estoque <SortIcon col="estoque" />
                  </button>
                </TableHead>
                <TableHead className="hidden xl:table-cell">Fornecedor</TableHead>
                <TableHead>
                  <button
                    className="flex items-center gap-1.5 font-medium text-foreground hover:text-primary transition-colors"
                    onClick={() => handleSort("status")}
                  >
                    Status <SortIcon col="status" />
                  </button>
                </TableHead>
                <TableHead className="w-[52px]" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginados.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="h-48 text-center">
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <Package className="size-8 opacity-40" />
                      <p className="text-sm font-medium">Nenhum produto encontrado</p>
                      <p className="text-xs">Tente ajustar os filtros ou a busca.</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                paginados.map((produto) => {
                  const sc = statusConfig[produto.status]
                  return (
                    <TableRow key={produto.id} className="group">
                      <TableCell>
                        <span className="font-mono text-xs text-muted-foreground">{produto.sku}</span>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-0.5 min-w-0">
                          <Link
                            href={`/produtos/${produto.id}`}
                            className="font-medium text-sm hover:text-primary transition-colors truncate max-w-[220px]"
                          >
                            {produto.nome}
                          </Link>
                          <span className="text-xs text-muted-foreground lg:hidden">{produto.categoria}</span>
                          <span className="text-xs text-muted-foreground md:hidden">{formatCurrency(produto.preco)}</span>
                        </div>
                      </TableCell>
                      <TableCell className="hidden lg:table-cell">
                        <Badge variant="outline" className="text-xs font-normal">{produto.categoria}</Badge>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-medium text-sm">{formatCurrency(produto.preco)}</span>
                          <span className="text-xs text-muted-foreground">
                            Custo: {formatCurrency(produto.precoCusto)}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <EstoqueIndicator estoque={produto.estoque} estoqueMinimo={produto.estoqueMinimo} />
                      </TableCell>
                      <TableCell className="hidden xl:table-cell">
                        <span className="text-sm text-muted-foreground truncate max-w-[140px] block">{produto.fornecedor}</span>
                      </TableCell>
                      <TableCell>
                        <Badge variant={sc.variant} className="text-xs whitespace-nowrap">{sc.label}</Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="size-8 opacity-0 group-hover:opacity-100 data-[state=open]:opacity-100"
                              aria-label="Ações"
                            >
                              <MoreHorizontal className="size-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-44">
                            <DropdownMenuItem asChild>
                              <Link href={`/produtos/${produto.id}`} className="flex items-center gap-2 cursor-pointer">
                                <Eye className="size-4" /> Visualizar
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link href={`/produtos/${produto.id}/editar`} className="flex items-center gap-2 cursor-pointer">
                                <Pencil className="size-4" /> Editar
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-destructive focus:text-destructive flex items-center gap-2 cursor-pointer"
                              onClick={() => setExcluirId(produto.id)}
                            >
                              <Trash2 className="size-4" /> Excluir
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </div>

        {/* Footer da tabela */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Linhas por página:</span>
            <Select value={String(pageSize)} onValueChange={(v) => setPageSize(Number(v))}>
              <SelectTrigger className="h-8 w-[70px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PAGE_SIZE_OPTIONS.map((s) => (
                  <SelectItem key={s} value={String(s)}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Separator orientation="vertical" className="h-4 mx-1" />
            <span>
              {sorted.length === 0
                ? "0 resultados"
                : `${(pagina - 1) * pageSize + 1}–${Math.min(pagina * pageSize, sorted.length)} de ${sorted.length}`}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={pagina <= 1}
                  aria-label="Página anterior"
                >
                  <ChevronLeft className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Página anterior</TooltipContent>
            </Tooltip>

            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === totalPages || Math.abs(p - pagina) <= 1)
              .reduce<(number | "...")[]>((acc, p, idx, arr) => {
                if (idx > 0 && (p as number) - (arr[idx - 1] as number) > 1) acc.push("...")
                acc.push(p)
                return acc
              }, [])
              .map((p, i) =>
                p === "..." ? (
                  <span key={`ellipsis-${i}`} className="px-2 text-muted-foreground text-sm">…</span>
                ) : (
                  <Button
                    key={p}
                    variant={pagina === p ? "default" : "outline"}
                    size="icon"
                    className="size-8"
                    onClick={() => setPage(p as number)}
                    aria-label={`Página ${p}`}
                    aria-current={pagina === p ? "page" : undefined}
                  >
                    <span className="text-xs">{p}</span>
                  </Button>
                )
              )}

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={pagina >= totalPages}
                  aria-label="Próxima página"
                >
                  <ChevronRight className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Próxima página</TooltipContent>
            </Tooltip>
          </div>
        </div>
      </div>

      {/* Modal de confirmação de exclusão */}
      <AlertDialog open={!!excluirId} onOpenChange={(open) => !open && setExcluirId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir o produto{" "}
              <strong className="text-foreground">{produtoParaExcluir?.nome}</strong>?
              Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => setExcluirId(null)}
            >
              Excluir produto
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </TooltipProvider>
  )
}
