import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";

export const APP_ROLES = ["SUPER_ADMIN", "STAFF", "CLIENT"] as const;
export type AppRole = (typeof APP_ROLES)[number];

export const auth = betterAuth({
  database: prismaAdapter(db, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "CLIENT",
        input: false,
      },
    },
  },
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 60 * 5,
    },
  },
  plugins: [nextCookies()],
});

export type AuthSession = typeof auth.$Infer.Session;

export function isAppRole(value: unknown): value is AppRole {
  return typeof value === "string" && (APP_ROLES as readonly string[]).includes(value);
}

export function normalizeRole(value: unknown): AppRole {
  return isAppRole(value) ? value : "CLIENT";
}

export function hasRole(role: unknown, allowedRoles: readonly AppRole[]): boolean {
  const normalized = normalizeRole(role);
  return allowedRoles.includes(normalized);
}

export async function getServerSession(): Promise<AuthSession | null> {
  return auth.api.getSession({
    headers: await headers(),
  });
}

export async function requireSession(redirectTo = "/login"): Promise<AuthSession> {
  const session = await getServerSession();
  if (!session) {
    redirect(redirectTo);
  }
  return session;
}

export async function requireRole(
  allowedRoles: readonly AppRole[],
  fallbackPath = "/dashboard?error=forbidden"
): Promise<AuthSession> {
  const session = await requireSession();
  if (!hasRole(session.user.role, allowedRoles)) {
    redirect(fallbackPath);
  }
  return session;
}
