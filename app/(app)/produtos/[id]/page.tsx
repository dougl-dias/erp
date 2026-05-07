import { notFound } from "next/navigation"
import { ProdutoDetalhe } from "../_components/produto-detalhe"
import { getProdutoById } from "@/lib/produtos-data"

interface Props {
  params: Promise<{ id: string }>
}

export default async function ProdutoDetalhePage({ params }: Props) {
  const { id } = await params
  const produto = getProdutoById(id)

  if (!produto) notFound()

  return <ProdutoDetalhe produto={produto} />
}
