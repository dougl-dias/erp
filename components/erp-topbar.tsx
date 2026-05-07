"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { Moon, Sun, Bell, Search, ChevronRight, Home } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const routeLabels: Record<string, string> = {
  "": "Início",
  dashboard: "Dashboard",
  relatorios: "Relatórios",
  vendas: "Vendas",
  compras: "Compras",
  estoque: "Estoque",
  pedidos: "Pedidos",
  financeiro: "Financeiro",
  rh: "Recursos Humanos",
  produtos: "Produtos",
  configuracoes: "Configurações",
  novo: "Novo Produto",
  editar: "Editar",
}

function useBreadcrumbs() {
  const pathname = usePathname()
  const segments = pathname.split("/").filter(Boolean)

  const crumbs = segments.map((seg, i) => {
    // Para IDs de produto (segmento após "produtos" que não é "novo")
    const isProductId = segments[i - 1] === "produtos" && seg !== "novo"
    return {
      label: isProductId ? `Produto #${seg.slice(0, 4).toUpperCase()}` : (routeLabels[seg] ?? seg.charAt(0).toUpperCase() + seg.slice(1)),
      href: "/" + segments.slice(0, i + 1).join("/"),
      isLast: i === segments.length - 1,
    }
  })

  return crumbs
}

export function ErpTopbar() {
  const { setTheme, resolvedTheme } = useTheme()
  const crumbs = useBreadcrumbs()

  return (
    <header className="sticky top-0 z-30 flex items-center h-16 px-4 bg-background/95 backdrop-blur border-b border-border gap-4">
      {/* Breadcrumbs */}
      <div className="flex-1 min-w-0">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/dashboard" className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
                <Home className="size-3.5" />
                <span className="sr-only">Dashboard</span>
              </BreadcrumbLink>
            </BreadcrumbItem>
            {crumbs.length === 0 && (
              <>
                <BreadcrumbSeparator>
                  <ChevronRight className="size-3.5" />
                </BreadcrumbSeparator>
                <BreadcrumbItem>
                  <BreadcrumbPage>Dashboard</BreadcrumbPage>
                </BreadcrumbItem>
              </>
            )}
            {crumbs.map((crumb) => (
              <React.Fragment key={crumb.href}>
                <BreadcrumbSeparator>
                  <ChevronRight className="size-3.5" />
                </BreadcrumbSeparator>
                <BreadcrumbItem>
                  {crumb.isLast ? (
                    <BreadcrumbPage className="font-medium">{crumb.label}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink href={crumb.href} className="text-muted-foreground hover:text-foreground">
                      {crumb.label}
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
              </React.Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      {/* Search */}
      <div className="hidden md:flex relative w-64 shrink-0">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
        <Input
          placeholder="Buscar..."
          className="pl-9 h-9 bg-muted/50 border-transparent focus-visible:bg-background"
        />
        <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground sm:flex">
          ⌘K
        </kbd>
      </div>

      <Separator orientation="vertical" className="h-6 hidden md:block" />

      {/* Actions */}
      <div className="flex items-center gap-1">
        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative size-9" aria-label="Notificações">
              <Bell className="size-4" />
              <Badge className="absolute -top-0.5 -right-0.5 size-4 p-0 flex items-center justify-center text-[10px] font-bold leading-none rounded-full bg-destructive text-destructive-foreground border-2 border-background">
                4
              </Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel className="flex items-center justify-between">
              Notificações
              <Badge variant="secondary" className="text-xs">4 novas</Badge>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {[
              { title: "Pedido #4521 aprovado", time: "há 5 min", dot: "bg-green-500" },
              { title: "Estoque crítico: Produto A", time: "há 23 min", dot: "bg-yellow-500" },
              { title: "Novo cliente cadastrado", time: "há 1h", dot: "bg-blue-500" },
              { title: "Relatório mensal disponível", time: "há 2h", dot: "bg-muted-foreground" },
            ].map((n, i) => (
              <DropdownMenuItem key={i} className="flex items-start gap-3 py-3 cursor-pointer">
                <span className={`mt-1.5 size-2 rounded-full shrink-0 ${n.dot}`} />
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="text-sm font-medium leading-tight">{n.title}</span>
                  <span className="text-xs text-muted-foreground">{n.time}</span>
                </div>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="justify-center text-sm text-primary font-medium">
              Ver todas
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Dark mode toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="size-9"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          aria-label="Alternar tema"
        >
          <Sun className="size-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>

        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-2 h-9 px-2 hover:bg-accent" aria-label="Menu do usuário">
              <Avatar className="size-7">
                <AvatarImage src="https://github.com/shadcn.png" alt="Carlos Silva" />
                <AvatarFallback className="text-xs">CS</AvatarFallback>
              </Avatar>
              <div className="hidden md:flex flex-col items-start">
                <span className="text-sm font-medium leading-tight">Carlos Silva</span>
                <span className="text-xs text-muted-foreground leading-tight">Administrador</span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col gap-0.5">
                <span className="font-medium">Carlos Silva</span>
                <span className="text-xs text-muted-foreground font-normal">carlos@nexuserp.com.br</span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Meu Perfil</DropdownMenuItem>
            <DropdownMenuItem>Configurações da Conta</DropdownMenuItem>
            <DropdownMenuItem>Suporte</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:text-destructive">
              Sair
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
