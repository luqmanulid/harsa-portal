import type { Metadata } from "next";
import { normalizeRole, requireRole } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Portal Klien | Harsa Portal",
};

export default async function ClientPage() {
  const session = await requireRole(["CLIENT", "SUPER_ADMIN"]);
  const role = normalizeRole(session.user.role);

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Area Klien</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Halaman ini dilindungi untuk role CLIENT (dan SUPER_ADMIN). Anda masuk sebagai{" "}
        <span className="font-medium text-zinc-900 dark:text-zinc-100">{session.user.email}</span> ({role}).
      </p>
    </div>
  );
}
