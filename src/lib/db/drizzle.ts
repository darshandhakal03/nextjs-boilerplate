import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "@/lib/db/schema";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required");
}

declare global {
   
  var __postgres__: postgres.Sql | undefined;
}

const client = globalThis.__postgres__ ?? postgres(connectionString, { prepare: false });

if (process.env.NODE_ENV !== "production") {
  globalThis.__postgres__ = client;
}

export const db = drizzle(client, { schema });
