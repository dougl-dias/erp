import { notFound } from "next/navigation"
import { ProdutoForm } from "../../_components/produto-form"
import { getProdutoById } from "@/lib/produtos-data"

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditarProdutoPage({ params }: Props) {
  const { id } = await params
  const produto = getProdutoById(id)

  if (!produto) notFound()

  return (
    <ProdutoForm
      modo="editar"
      titulo={`Editar: ${produto.nome}`}
      descricao={`SKU ${produto.sku} — Atualize os dados do produto conforme necessário.`}
      initialData={produto}
    />
  )
}
