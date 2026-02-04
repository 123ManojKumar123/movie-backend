import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

const adapter = new PrismaNeon({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
  log:
    process.env.NODE_ENV === "development"
      ? ["query", "info", "warn", "error"]
      : ["error"],
});

// Function to connect to the database using prismaClient, here prisma works as the ORM(Object relational mapping) tool
// prisma helps to interact with the database in an easier way using JS/TS instead of writing raw SQL queries.
// It also provides type safety and autocompletion features. Main reason we installed prisma as a dev dependency.
const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log("Connected to the database successfully via prisma.");
  } catch (error) {
    console.error("Error connecting to the database:", error);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  try {
    await prisma.$disconnect();
  } catch (error) {
    console.error("Error disconnecting from the database:", error);
  }
};

export { prisma, connectDB, disconnectDB };
