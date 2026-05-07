import type { DefaultSession } from "next-auth"
import type { AppRole, AppTenant } from "@/lib/auth/types"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      role: AppRole
      tenant: AppTenant
    } & DefaultSession["user"]
  }

  interface User {
    role: AppRole
    tenantId: string
    tenantSlug: string
    tenantName: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: AppRole
    tenantId?: string
    tenantSlug?: string
    tenantName?: string
  }
}
