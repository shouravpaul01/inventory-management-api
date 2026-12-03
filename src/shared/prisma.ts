import { PrismaClient } from "@prisma/client";
import { initiateSuperAdmin } from "../db/seed";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
  prismaSeeded?: boolean;
};

const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

async function connectPrisma() {
  try {
    await prisma.$connect();
    console.log("Prisma connected to the database successfully!");

    if (!globalForPrisma.prismaSeeded) {
      globalForPrisma.prismaSeeded = true;
      await initiateSuperAdmin();
    }
  } catch (error) {
    console.error("Prisma connection failed:", error);
    if (!process.env.VERCEL) {
      process.exit(1);
    }
  }
}

connectPrisma();

export default prisma;
