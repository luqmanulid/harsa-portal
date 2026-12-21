import Link from "next/link";
import type { Metadata } from "next";
import { hasRole, normalizeRole, requireSession } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Dashboard | Harsa Portal",
};

interface DashboardPageProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const session = await requireSession();
  const params = await searchParams;
  const role = normalizeRole(session.user.role);

  return (
    <div className="space-y-6">
      {params.error === "forbidden" && (
        <div
          role="alert"
          className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300"
        >
          Anda tidak memiliki izin untuk mengakses halaman tersebut.
        </div>
      )}

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          Portal Terautentikasi
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          Selamat datang, {session.user.name}
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Email: <span className="font-medium text-zinc-900 dark:text-zinc-100">{session.user.email}</span>{" "}
          · Role aktif:{" "}
          <span className="inline-flex items-center rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-semibold text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
            {role}
          </span>
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {hasRole(role, ["SUPER_ADMIN", "STAFF"]) && (
            <Link
              href="/admin"
              className="inline-flex h-10 items-center rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              Buka Area Admin
            </Link>
          )}
          {hasRole(role, ["CLIENT", "SUPER_ADMIN"]) && (
            <Link
              href="/client"
              className="inline-flex h-10 items-center rounded-lg border border-zinc-300 px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              Buka Area Client
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
