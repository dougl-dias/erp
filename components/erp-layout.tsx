"use client"

import * as React from "react"
import { ErpSidebar } from "@/components/erp-sidebar"
import { ErpTopbar } from "@/components/erp-topbar"
import { useMediaQuery } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"

export function ErpLayout({ children }: { children: React.ReactNode }) {
  const isMobile = useMediaQuery("(max-width: 768px)")
  const [collapsed, setCollapsed] = React.useState(false)

  // Auto-collapse on mobile
  React.useEffect(() => {
    if (isMobile) setCollapsed(true)
  }, [isMobile])

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <ErpSidebar collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />
      <div className={cn("flex flex-col flex-1 min-w-0 overflow-hidden")}>
        <ErpTopbar />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
