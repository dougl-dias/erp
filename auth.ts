import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { z } from "zod"
import type { AppRole } from "@/lib/auth/types"

interface MockUser {
  id: string
  name: string
  email: string
  password: string
  role: AppRole
  tenantId: string
  tenantSlug: string
  tenantName: string
}

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

const authSecret =
  process.env.AUTH_SECRET ??
  (process.env.NODE_ENV === "production"
    ? undefined
    : "nexuserp-dev-secret-change-before-production")

const mockUsers: MockUser[] = [
  {
    id: "usr_mock_owner",
    name: "Carlos Silva",
    email: "carlos@nexuserp.com.br",
    password: "nexuserp123",
    role: "owner",
    tenantId: "tenant_demo",
    tenantSlug: "empresa-demo",
    tenantName: "Empresa Ltda.",
  },
]

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: authSecret,
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  providers: [
    Credentials({
      name: "Email e senha",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Senha", type: "password" },
      },
      async authorize(credentials) {
        const parsed = credentialsSchema.safeParse(credentials)

        if (!parsed.success) {
          return null
        }

        const user = mockUsers.find(
          (candidate) =>
            candidate.email === parsed.data.email &&
            candidate.password === parsed.data.password
        )

        if (!user) {
          return null
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          tenantId: user.tenantId,
          tenantSlug: user.tenantSlug,
          tenantName: user.tenantName,
        }
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = user.role
        token.tenantId = user.tenantId
        token.tenantSlug = user.tenantSlug
        token.tenantName = user.tenantName
      }

      return token
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? ""
        session.user.role = (token.role as AppRole | undefined) ?? "viewer"
        session.user.tenant = {
          id: (token.tenantId as string | undefined) ?? "tenant_unknown",
          slug: (token.tenantSlug as string | undefined) ?? "tenant-unknown",
          name: (token.tenantName as string | undefined) ?? "Tenant desconhecido",
        }
      }

      return session
    },
  },
})
