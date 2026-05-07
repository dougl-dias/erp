"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  DollarSign,
  ShoppingCart,
  Package,
  Truck,
  Users,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Building2,
  ClipboardList,
  Layers,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

const navGroups = [
  {
    label: "Principal",
    items: [
      { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard", badge: null },
      { label: "Relatórios", icon: BarChart3, href: "/relatorios", badge: null },
    ],
  },
  {
    label: "Operações",
    items: [
      { label: "Vendas", icon: ShoppingCart, href: "/vendas", badge: "12" },
      { label: "Compras", icon: Truck, href: "/compras", badge: null },
      { label: "Estoque", icon: Package, href: "/estoque", badge: "3" },
      { label: "Pedidos", icon: ClipboardList, href: "/pedidos", badge: null },
    ],
  },
  {
    label: "Gestão",
    items: [
      { label: "Financeiro", icon: DollarSign, href: "/financeiro", badge: null },
      { label: "Recursos Humanos", icon: Users, href: "/rh", badge: null },
      { label: "Produtos", icon: Layers, href: "/produtos", badge: null },
    ],
  },
]

const bottomItems = [
  { label: "Configurações", icon: Settings, href: "/configuracoes" },
]

interface ErpSidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export function ErpSidebar({ collapsed, onToggle }: ErpSidebarProps) {
  const pathname = usePathname()

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          "relative flex flex-col h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-in-out shrink-0",
          collapsed ? "w-16" : "w-64"
        )}
      >
        {/* Logo */}
        <div className={cn("flex items-center h-16 px-4 border-b border-sidebar-border shrink-0", collapsed ? "justify-center" : "gap-3")}>
          <div className="flex items-center justify-center size-8 rounded-lg bg-primary shrink-0">
            <Building2 className="size-4 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-semibold text-sidebar-foreground truncate">NexusERP</span>
              <span className="text-xs text-muted-foreground truncate">Empresa Ltda.</span>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-2">
          {navGroups.map((group, gi) => (
            <div key={gi} className="mb-4">
              {!collapsed && (
                <p className="px-2 mb-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  {group.label}
                </p>
              )}
              {collapsed && gi > 0 && <Separator className="my-3 bg-sidebar-border" />}
              <ul className="flex flex-col gap-0.5">
                {group.items.map((item) => {
                  const isActive = pathname === item.href
                  const link = (
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center rounded-md px-2 py-2 text-sm font-medium transition-colors",
                        collapsed ? "justify-center" : "gap-3",
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      )}
                    >
                      <item.icon className="size-4 shrink-0" />
                      {!collapsed && (
                        <>
                          <span className="flex-1 truncate">{item.label}</span>
                          {item.badge && (
                            <Badge
                              variant={isActive ? "outline" : "secondary"}
                              className={cn("text-xs h-5 min-w-5 px-1.5", isActive && "border-primary-foreground/40 text-primary-foreground")}
                            >
                              {item.badge}
                            </Badge>
                          )}
                        </>
                      )}
                    </Link>
                  )

                  return (
                    <li key={item.href}>
                      {collapsed ? (
                        <Tooltip>
                          <TooltipTrigger asChild>{link}</TooltipTrigger>
                          <TooltipContent side="right" className="flex items-center gap-2">
                            {item.label}
                            {item.badge && <Badge variant="secondary" className="text-xs h-4 px-1">{item.badge}</Badge>}
                          </TooltipContent>
                        </Tooltip>
                      ) : link}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Bottom items */}
        <div className="shrink-0 border-t border-sidebar-border px-2 py-3">
          {bottomItems.map((item) => {
            const isActive = pathname === item.href
            const link = (
              <Link
                href={item.href}
                className={cn(
                  "flex items-center rounded-md px-2 py-2 text-sm font-medium transition-colors",
                  collapsed ? "justify-center" : "gap-3",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <item.icon className="size-4 shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            )
            return (
              <div key={item.href}>
                {collapsed ? (
                  <Tooltip>
                    <TooltipTrigger asChild>{link}</TooltipTrigger>
                    <TooltipContent side="right">{item.label}</TooltipContent>
                  </Tooltip>
                ) : link}
              </div>
            )
          })}
        </div>

        {/* Toggle button */}
        <Button
          variant="outline"
          size="icon"
          onClick={onToggle}
          className="absolute -right-3.5 top-[72px] size-7 rounded-full border bg-background shadow-sm z-10"
          aria-label={collapsed ? "Expandir sidebar" : "Recolher sidebar"}
        >
          {collapsed ? <ChevronRight className="size-3.5" /> : <ChevronLeft className="size-3.5" />}
        </Button>
      </aside>
    </TooltipProvider>
  )
}
