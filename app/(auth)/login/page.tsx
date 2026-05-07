/**
 * Placeholder para a tela de login.
 * No futuro esta página conterá o formulário de autenticação.
 * O layout (auth)/layout.tsx redirecionará automaticamente
 * para /dashboard caso o usuário já esteja autenticado.
 */
export const metadata = {
  title: "Entrar — NexusERP",
  description: "Acesse o sistema de gestão empresarial.",
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="flex items-center justify-center size-12 rounded-xl bg-primary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="size-6 text-primary-foreground"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
          </svg>
        </div>
        <h1 className="text-xl font-semibold text-foreground">NexusERP</h1>
        <p className="text-sm text-muted-foreground max-w-xs">
          A tela de autenticação será implementada aqui. Por ora, acesse o sistema diretamente via{" "}
          <a href="/dashboard" className="text-primary underline-offset-4 hover:underline font-medium">
            /dashboard
          </a>
          .
        </p>
      </div>
    </div>
  )
}
