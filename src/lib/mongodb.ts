import { MongoClient } from "mongodb";

const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

let clientPromise: Promise<MongoClient> | undefined;

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is not defined");
  }

  const cachedPromise =
    process.env.NODE_ENV === "development"
      ? globalForMongo._mongoClientPromise
      : clientPromise;

  if (cachedPromise) {
    return cachedPromise;
  }

  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 10000,
  });

  const connectionPromise = client.connect().catch(async (error) => {
    clientPromise = undefined;
    globalForMongo._mongoClientPromise = undefined;

    await client.close().catch(() => undefined);

    throw error;
  });

  if (process.env.NODE_ENV === "development") {
    globalForMongo._mongoClientPromise = connectionPromise;
  } else {
    clientPromise = connectionPromise;
  }

  return connectionPromise;
}

export async function getDb() {
  const client = await getClientPromise();

  return client.db(process.env.MONGODB_DB_NAME ?? "ecom");
}
