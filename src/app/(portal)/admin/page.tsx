import type { Metadata } from "next";
import { normalizeRole, requireRole } from "@/lib/auth";
import { db } from "@/lib/db";

export const metadata: Metadata = {
  title: "Admin | Harsa Portal",
};

export default async function AdminPage() {
  const session = await requireRole(["SUPER_ADMIN", "STAFF"]);
  const role = normalizeRole(session.user.role);

  const [userCount, serviceCount, portfolioCount, inquiryCount] = await Promise.all([
    db.user.count(),
    db.service.count(),
    db.portfolio.count(),
    db.inquiry.count(),
  ]);

  const stats = [
    { label: "Total Pengguna", value: userCount },
    { label: "Layanan", value: serviceCount },
    { label: "Portofolio", value: portfolioCount },
    { label: "Inquiry Masuk", value: inquiryCount },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Area Admin</h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Hanya dapat diakses oleh role SUPER_ADMIN dan STAFF. Login sebagai {session.user.email} ({role}).
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
          >
            <p className="text-xs font-medium text-zinc-500">{item.label}</p>
            <p className="mt-2 text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
