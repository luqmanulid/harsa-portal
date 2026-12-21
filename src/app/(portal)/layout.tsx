import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { LayoutDashboard, ShieldCheck, Briefcase } from "lucide-react";
import { hasRole, normalizeRole, requireSession } from "@/lib/auth";
import { LogoutButton } from "@/components/portal/logout-button";

async function PortalShell({ children }: { children: ReactNode }) {
  const session = await requireSession();
  const role = normalizeRole(session.user.role);
  const canAccessAdmin = hasRole(role, ["SUPER_ADMIN", "STAFF"]);
  const canAccessClient = hasRole(role, ["CLIENT", "SUPER_ADMIN"]);

  return (
    <div className="flex min-h-screen flex-1 flex-col bg-zinc-50 dark:bg-zinc-950">
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/90">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <Link
              href="/dashboard"
              className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
            >
              Harsa Portal
            </Link>
            <nav className="flex items-center gap-1 text-sm">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
              {canAccessAdmin && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Admin
                </Link>
              )}
              {canAccessClient && (
                <Link
                  href="/client"
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  <Briefcase className="h-4 w-4" />
                  Client
                </Link>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {session.user.name}
              </p>
              <p className="text-xs text-zinc-500">{role}</p>
            </div>
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}

export default function PortalLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-1 items-center justify-center bg-zinc-50 text-sm text-zinc-500 dark:bg-zinc-950">
          Memuat sesi portal...
        </div>
      }
    >
      <PortalShell>{children}</PortalShell>
    </Suspense>
  );
}
