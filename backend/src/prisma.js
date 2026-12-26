import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { requireDatabaseUrl } from "./config.js";

const adapter = new PrismaPg({ connectionString: requireDatabaseUrl() });
export const prisma = new PrismaClient({ adapter });
