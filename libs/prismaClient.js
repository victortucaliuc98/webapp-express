import 'dotenv/config';
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/index.js";

const databaseUrl = new URL(process.env.DATABASE_URL);
databaseUrl.searchParams.set("allowPublicKeyRetrieval", "true");

const adapter = new PrismaMariaDb(databaseUrl.toString());
const prisma = new PrismaClient({
    adapter,
});

export default prisma;