import { Collection, Db, MongoClient } from "mongodb";

export interface ContactCountDoc {
  visitorId: string;
  method: "phone" | "whatsapp" | "form";
  page: string;
  createdAt: Date;
}

const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
  _contactIndexEnsured?: boolean;
};

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not defined.");
  }
  if (!globalForMongo._mongoClientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
    });
    globalForMongo._mongoClientPromise = client.connect();
  }
  return globalForMongo._mongoClientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getClientPromise();
  const dbName = process.env.MONGODB_DB || "riyadh_mover_packer";
  return client.db(dbName);
}

export async function getContactCountCollection(): Promise<Collection<ContactCountDoc>> {
  const db = await getDb();
  const collection = db.collection<ContactCountDoc>("contact_count");

  if (!globalForMongo._contactIndexEnsured) {
    globalForMongo._contactIndexEnsured = true;
    await collection.createIndex({ visitorId: 1, createdAt: -1 }).catch(() => {
      globalForMongo._contactIndexEnsured = false;
    });
  }

  return collection;
}
