"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Save, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  categorias,
  fornecedores,
  unidades,
  statusConfig,
  type Produto,
  type ProdutoStatus,
} from "@/lib/produtos-data"

type FormData = Omit<Produto, "id" | "criadoEm" | "atualizadoEm">

const defaultForm: FormData = {
  sku: "",
  nome: "",
  categoria: "",
  subcategoria: "",
  preco: 0,
  precoCusto: 0,
  estoque: 0,
  estoqueMinimo: 0,
  unidade: "un",
  fornecedor: "",
  fornecedorId: "",
  status: "rascunho",
  descricao: "",
  peso: 0,
  dimensoes: "",
  codigoBarras: "",
}

interface ProdutoFormProps {
  initialData?: Partial<FormData>
  modo: "criar" | "editar"
  titulo: string
  descricao: string
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null
  return <p className="text-xs text-destructive mt-1">{msg}</p>
}

export function ProdutoForm({ initialData, modo, titulo, descricao }: ProdutoFormProps) {
  const router = useRouter()
  const [form, setForm] = React.useState<FormData>({ ...defaultForm, ...initialData })
  const [errors, setErrors] = React.useState<Partial<Record<keyof FormData, string>>>({})
  const [salvando, setSalvando] = React.useState(false)

  function set<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  function validate(): boolean {
    const errs: Partial<Record<keyof FormData, string>> = {}
    if (!form.sku.trim()) errs.sku = "SKU é obrigatório"
    if (!form.nome.trim()) errs.nome = "Nome é obrigatório"
    if (!form.categoria) errs.categoria = "Categoria é obrigatória"
    if (form.preco <= 0) errs.preco = "Preço deve ser maior que zero"
    if (!form.fornecedor) errs.fornecedor = "Fornecedor é obrigatório"
    if (!form.status) errs.status = "Status é obrigatório"
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setSalvando(true)
    // Simula chamada ao backend
    await new Promise((r) => setTimeout(r, 800))
    setSalvando(false)
    router.push("/produtos")
  }

  const margem =
    form.preco > 0 && form.precoCusto > 0
      ? (((form.preco - form.precoCusto) / form.preco) * 100).toFixed(1)
      : null

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex flex-col gap-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-start gap-4">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-9 shrink-0 mt-0.5"
            onClick={() => router.back()}
            aria-label="Voltar"
          >
            <ArrowLeft className="size-4" />
          </Button>
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl font-semibold tracking-tight text-balance">{titulo}</h1>
            <p className="text-sm text-muted-foreground mt-0.5">{descricao}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button type="button" variant="outline" onClick={() => router.back()}>
              Cancelar
            </Button>
            <Button type="submit" disabled={salvando}>
              {salvando ? (
                <span className="flex items-center gap-2">
                  <span className="size-3.5 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
                  Salvando...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Save className="size-4" />
                  {modo === "criar" ? "Criar Produto" : "Salvar Alterações"}
                </span>
              )}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Coluna principal */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Informações básicas */}
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-base">Informações Básicas</CardTitle>
                <CardDescription>Nome, SKU e identificação do produto.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="nome">
                    Nome do Produto <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="nome"
                    placeholder="Ex: Monitor LED 27&quot; Full HD"
                    value={form.nome}
                    onChange={(e) => set("nome", e.target.value)}
                    className={cn(errors.nome && "border-destructive focus-visible:ring-destructive")}
                  />
                  <FieldError msg={errors.nome} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="sku">
                      SKU <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="sku"
                      placeholder="Ex: ELT-MON-001"
                      value={form.sku}
                      onChange={(e) => set("sku", e.target.value.toUpperCase())}
                      className={cn("font-mono", errors.sku && "border-destructive focus-visible:ring-destructive")}
                    />
                    <FieldError msg={errors.sku} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="codigoBarras">Código de Barras</Label>
                    <Input
                      id="codigoBarras"
                      placeholder="EAN-13"
                      value={form.codigoBarras}
                      onChange={(e) => set("codigoBarras", e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="descricao">Descrição</Label>
                  <Textarea
                    id="descricao"
                    placeholder="Descreva o produto, suas características e especificações..."
                    value={form.descricao}
                    onChange={(e) => set("descricao", e.target.value)}
                    rows={4}
                    className="resize-none"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Categorização */}
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-base">Categorização</CardTitle>
                <CardDescription>Categoria, subcategoria e fornecedor.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="categoria">
                      Categoria <span className="text-destructive">*</span>
                    </Label>
                    <Select value={form.categoria} onValueChange={(v) => set("categoria", v)}>
                      <SelectTrigger
                        id="categoria"
                        className={cn(errors.categoria && "border-destructive")}
                      >
                        <SelectValue placeholder="Selecione..." />
                      </SelectTrigger>
                      <SelectContent>
                        {categorias.map((c) => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FieldError msg={errors.categoria} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="subcategoria">Subcategoria</Label>
                    <Input
                      id="subcategoria"
                      placeholder="Ex: Monitores"
                      value={form.subcategoria}
                      onChange={(e) => set("subcategoria", e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="fornecedor">
                    Fornecedor <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={form.fornecedorId}
                    onValueChange={(id) => {
                      const f = fornecedores.find((f) => f.id === id)
                      if (f) { set("fornecedorId", f.id); set("fornecedor", f.nome) }
                    }}
                  >
                    <SelectTrigger
                      id="fornecedor"
                      className={cn(errors.fornecedor && "border-destructive")}
                    >
                      <SelectValue placeholder="Selecione o fornecedor..." />
                    </SelectTrigger>
                    <SelectContent>
                      {fornecedores.map((f) => (
                        <SelectItem key={f.id} value={f.id}>{f.nome}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FieldError msg={errors.fornecedor} />
                </div>
              </CardContent>
            </Card>

            {/* Preços */}
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-base">Precificação</CardTitle>
                <CardDescription>Preço de venda e custo do produto.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="preco">
                      Preço de Venda (R$) <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="preco"
                      type="number"
                      min={0}
                      step={0.01}
                      placeholder="0,00"
                      value={form.preco || ""}
                      onChange={(e) => set("preco", parseFloat(e.target.value) || 0)}
                      className={cn(errors.preco && "border-destructive focus-visible:ring-destructive")}
                    />
                    <FieldError msg={errors.preco} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="precoCusto">Preço de Custo (R$)</Label>
                    <Input
                      id="precoCusto"
                      type="number"
                      min={0}
                      step={0.01}
                      placeholder="0,00"
                      value={form.precoCusto || ""}
                      onChange={(e) => set("precoCusto", parseFloat(e.target.value) || 0)}
                    />
                  </div>
                </div>
                {margem && (
                  <div className="flex items-center gap-2 text-sm p-3 rounded-md bg-muted/50">
                    <span className="text-muted-foreground">Margem de lucro:</span>
                    <span className={cn("font-semibold", parseFloat(margem) < 20 ? "text-amber-600 dark:text-amber-400" : "text-green-600 dark:text-green-400")}>
                      {margem}%
                    </span>
                    {parseFloat(margem) < 20 && (
                      <Badge variant="outline" className="text-xs text-amber-600 border-amber-300 dark:border-amber-700">
                        Margem baixa
                      </Badge>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Estoque e logística */}
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-base">Estoque e Logística</CardTitle>
                <CardDescription>Quantidades, unidade de medida e dimensões físicas.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="unidade">Unidade</Label>
                    <Select value={form.unidade} onValueChange={(v) => set("unidade", v)}>
                      <SelectTrigger id="unidade">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {unidades.map((u) => (
                          <SelectItem key={u} value={u}>{u}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="estoque">Estoque Atual</Label>
                    <Input
                      id="estoque"
                      type="number"
                      min={0}
                      placeholder="0"
                      value={form.estoque || ""}
                      onChange={(e) => set("estoque", parseInt(e.target.value) || 0)}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="estoqueMinimo">Estoque Mínimo</Label>
                    <Input
                      id="estoqueMinimo"
                      type="number"
                      min={0}
                      placeholder="0"
                      value={form.estoqueMinimo || ""}
                      onChange={(e) => set("estoqueMinimo", parseInt(e.target.value) || 0)}
                    />
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="peso">Peso (kg)</Label>
                    <Input
                      id="peso"
                      type="number"
                      min={0}
                      step={0.001}
                      placeholder="0.000"
                      value={form.peso || ""}
                      onChange={(e) => set("peso", parseFloat(e.target.value) || 0)}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="dimensoes">Dimensões (C x L x A cm)</Label>
                    <Input
                      id="dimensoes"
                      placeholder="Ex: 30 x 20 x 10 cm"
                      value={form.dimensoes}
                      onChange={(e) => set("dimensoes", e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Coluna lateral */}
          <div className="flex flex-col gap-6">
            {/* Status */}
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-base">Status</CardTitle>
                <CardDescription>Visibilidade e estado do produto.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="status">
                    Status <span className="text-destructive">*</span>
                  </Label>
                  <Select value={form.status} onValueChange={(v) => set("status", v as ProdutoStatus)}>
                    <SelectTrigger id="status">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {(Object.entries(statusConfig) as [ProdutoStatus, (typeof statusConfig)[ProdutoStatus]][]).map(
                        ([key, cfg]) => (
                          <SelectItem key={key} value={key}>
                            <span className="flex items-center gap-2">
                              <Badge variant={cfg.variant} className="text-xs">{cfg.label}</Badge>
                            </span>
                          </SelectItem>
                        )
                      )}
                    </SelectContent>
                  </Select>
                </div>
                <div className="text-xs text-muted-foreground p-3 rounded-md bg-muted/40 leading-relaxed">
                  {form.status === "ativo" && "Produto visível e disponível para venda."}
                  {form.status === "inativo" && "Produto oculto e indisponível para novas vendas."}
                  {form.status === "rascunho" && "Produto salvo mas ainda não publicado."}
                  {form.status === "descontinuado" && "Produto fora de linha. Sem reposição de estoque."}
                </div>
              </CardContent>
            </Card>

            {/* Preview rápido */}
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="text-base">Resumo</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div className="flex items-center justify-center w-full h-24 rounded-lg bg-muted/50 border-2 border-dashed border-border">
                  <Package className="size-10 text-muted-foreground/40" />
                </div>
                <div className="flex flex-col gap-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">SKU</span>
                    <span className="font-mono font-medium text-xs">{form.sku || "—"}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Categoria</span>
                    <span>{form.categoria || "—"}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Preço</span>
                    <span className="font-semibold">
                      {form.preco > 0
                        ? new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(form.preco)
                        : "—"}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Estoque</span>
                    <span>{form.estoque} {form.unidade}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Status</span>
                    <Badge variant={statusConfig[form.status].variant} className="text-xs">
                      {statusConfig[form.status].label}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer de ações mobile */}
        <div className="flex justify-end gap-2 lg:hidden pb-4">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancelar
          </Button>
          <Button type="submit" disabled={salvando}>
            {salvando ? "Salvando..." : modo === "criar" ? "Criar Produto" : "Salvar Alterações"}
          </Button>
        </div>
      </div>
    </form>
  )
}
