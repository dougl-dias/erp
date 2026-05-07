export type AppRole = "owner" | "admin" | "member" | "viewer"

export interface AppTenant {
  id: string
  slug: string
  name: string
}

export interface AppSessionUser {
  id: string
  name: string
  email: string
  role: AppRole
  tenant: AppTenant
}
