import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { LoginForm } from "@/components/portal/login-form";

export const metadata: Metadata = {
  title: "Masuk | Harsa Portal",
  description: "Masuk ke portal klien dan admin Harsa.",
};

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Masuk ke Harsa Portal
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Gunakan akun terdaftar untuk mengakses dashboard sesuai role Anda.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="h-48 animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-800" />
        }
      >
        <LoginForm />
      </Suspense>

      <div className="text-center text-xs text-zinc-500">
        <Link href="/" className="underline underline-offset-4 hover:text-zinc-800 dark:hover:text-zinc-200">
          Kembali ke halaman utama
        </Link>
      </div>
    </div>
  );
}
