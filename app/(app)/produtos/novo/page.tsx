import { ProdutoForm } from "../_components/produto-form"

export const metadata = {
  title: "Novo Produto — NexusERP",
}

export default function NovoProdutoPage() {
  return (
    <ProdutoForm
      modo="criar"
      titulo="Novo Produto"
      descricao="Preencha os dados para cadastrar um novo produto no sistema."
    />
  )
}
