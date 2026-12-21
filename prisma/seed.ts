import "dotenv/config";
import { config as loadEnv } from "dotenv";
import { PrismaPg } from "@prisma/adapter-pg";
import { hashPassword } from "better-auth/crypto";
import { PrismaClient, Role } from "../src/generated/prisma/client";

loadEnv({ path: ".env.local", override: false });

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set. Check your .env.local file.");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

interface SeedUserInput {
  email: string;
  name: string;
  password: string;
  role: Role;
}

async function upsertUserWithCredential(input: SeedUserInput) {
  const passwordHash = await hashPassword(input.password);

  const user = await prisma.user.upsert({
    where: { email: input.email },
    update: {
      name: input.name,
      role: input.role,
      emailVerified: true,
    },
    create: {
      email: input.email,
      name: input.name,
      role: input.role,
      emailVerified: true,
    },
  });

  const existingAccount = await prisma.account.findFirst({
    where: {
      userId: user.id,
      providerId: "credential",
    },
  });

  if (existingAccount) {
    await prisma.account.update({
      where: { id: existingAccount.id },
      data: { password: passwordHash },
    });
  } else {
    await prisma.account.create({
      data: {
        userId: user.id,
        accountId: user.id,
        providerId: "credential",
        password: passwordHash,
      },
    });
  }

  return user;
}

async function main() {
  console.log("Seeding Harsa Portal database...");

  const adminEmail = process.env.SEED_ADMIN_EMAIL ?? "admin@harsa.id";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD ?? "AdminHarsa123!";
  const adminName = process.env.SEED_ADMIN_NAME ?? "Super Admin Harsa";

  const usersToSeed: SeedUserInput[] = [
    {
      email: adminEmail,
      name: adminName,
      password: adminPassword,
      role: Role.SUPER_ADMIN,
    },
    {
      email: "staff@harsa.id",
      name: "Staff Operasional Harsa",
      password: "StaffHarsa123!",
      role: Role.STAFF,
    },
    {
      email: "client@harsa.id",
      name: "Klien Demo Harsa",
      password: "ClientHarsa123!",
      role: Role.CLIENT,
    },
  ];

  for (const u of usersToSeed) {
    const user = await upsertUserWithCredential(u);
    console.log(`  ✓ User ready: ${user.email} (${user.role})`);
  }

  await prisma.service.upsert({
    where: { slug: "pengembangan-aplikasi-web" },
    update: {},
    create: {
      slug: "pengembangan-aplikasi-web",
      title: "Pengembangan Aplikasi Web & Portal",
      summary: "Bangun website company profile terintegrasi dengan portal klien dan sistem internal.",
      description:
        "Kami merancang dan membangun aplikasi web modern berbasis Next.js, TypeScript, dan PostgreSQL yang aman, cepat, dan mudah dikembangkan.",
      icon: "Globe",
      featured: true,
      order: 1,
      published: true,
    },
  });

  await prisma.service.upsert({
    where: { slug: "sistem-informasi-enterprise" },
    update: {},
    create: {
      slug: "sistem-informasi-enterprise",
      title: "Sistem Informasi & Integrasi API",
      summary: "Otomatisasi alur kerja bisnis dengan kontrol akses multi-role (RBAC).",
      description:
        "Solusi sistem informasi untuk operasional tim, manajemen proyek, dan pelaporan real-time yang terintegrasi dengan layanan eksternal.",
      icon: "ShieldCheck",
      featured: true,
      order: 2,
      published: true,
    },
  });

  await prisma.portfolio.upsert({
    where: { slug: "portal-klien-harsa" },
    update: {},
    create: {
      slug: "portal-klien-harsa",
      title: "Portal Klien Terpadu Harsa",
      clientName: "PT Harsa Teknologi",
      category: "Web Application",
      summary: "Platform terintegrasi untuk company profile, manajemen inquiry, dan dashboard klien.",
      description:
        "Implementasi arsitektur Next.js App Router dengan pemisahan area publik dan portal multi-role menggunakan PostgreSQL, Prisma, dan Better Auth.",
      featured: true,
      published: true,
    },
  });

  console.log("Seeding completed.");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
