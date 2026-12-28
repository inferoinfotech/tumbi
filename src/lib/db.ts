import "server-only";
import { MongoClient, type Collection, type Db, type Document } from "mongodb";
import { createSeed } from "./seed";
import type { ContactMessage, Enquiry, Product, Settings } from "./types";

type Cached = { client: MongoClient; ready: Promise<Db> };

const globalForMongo = globalThis as unknown as { __tumbiMongo?: Cached };

function connect(): Promise<Db> {
  if (globalForMongo.__tumbiMongo) return globalForMongo.__tumbiMongo.ready;
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set. Add it to .env.local (see .env.example).");
  const client = new MongoClient(uri, { maxPoolSize: 10, serverSelectionTimeoutMS: 10_000 });
  const ready = client.connect().then(async (c) => {
    const db = c.db(process.env.MONGODB_DB || "tumbi");
    await prepare(db);
    return db;
  });
  ready.catch(() => {
    globalForMongo.__tumbiMongo = undefined;
  });
  globalForMongo.__tumbiMongo = { client, ready };
  return ready;
}

/** Creates indexes and seeds sample data exactly once per database. */
async function prepare(db: Db) {
  await Promise.all([
    db.collection("products").createIndex({ id: 1 }, { unique: true }),
    db.collection("products").createIndex({ slug: 1 }, { unique: true }),
    db.collection("enquiries").createIndex({ id: 1 }, { unique: true }),
    db.collection("enquiries").createIndex({ createdAt: -1 }),
    db.collection("messages").createIndex({ id: 1 }, { unique: true }),
  ]);

  const seed = createSeed();
  await db
    .collection<{ _id: string } & Settings>("settings")
    .updateOne({ _id: "store" }, { $setOnInsert: seed.settings }, { upsert: true });

  const claimed = await db
    .collection<{ _id: string; at: Date }>("meta")
    .updateOne({ _id: "seeded" }, { $setOnInsert: { at: new Date() } }, { upsert: true });
  if (claimed.upsertedCount === 1 && seed.products.length) {
    await db.collection<Product>("products").bulkWrite(
      seed.products.map((p) => ({
        updateOne: { filter: { id: p.id }, update: { $setOnInsert: compact(p) }, upsert: true },
      })),
    );
  }
}

async function col<T extends Document>(name: string): Promise<Collection<T>> {
  return (await connect()).collection<T>(name);
}

const noId = { projection: { _id: 0 } } as const;

/** Removes `undefined` keys so Mongo doesn't store them as null. */
function compact<T extends object>(obj: T): T {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined)) as T;
}

/* ---------- settings ---------- */

type SettingsDoc = { _id: string } & Settings;

export async function readSettings(): Promise<Settings> {
  const doc = await (await col<SettingsDoc>("settings")).findOne({ _id: "store" }, noId);
  return { ...createSeed().settings, ...(doc as Settings | null) };
}

export async function writeSettings(settings: Settings) {
  await (await col<SettingsDoc>("settings")).updateOne({ _id: "store" }, { $set: settings }, { upsert: true });
}

/* ---------- products ---------- */

export async function listProducts(): Promise<Product[]> {
  return (await col<Product>("products")).find({}, noId).sort({ createdAt: -1 }).toArray();
}

export async function findProduct(query: { id: string } | { slug: string }): Promise<Product | null> {
  return (await col<Product>("products")).findOne(query, noId);
}

export async function findProductsByIds(ids: string[]): Promise<Product[]> {
  return (await col<Product>("products")).find({ id: { $in: ids } }, noId).toArray();
}

export async function slugTaken(slug: string, exceptId?: string) {
  const filter = exceptId ? { slug, id: { $ne: exceptId } } : { slug };
  return (await (await col<Product>("products")).countDocuments(filter, { limit: 1 })) > 0;
}

export async function insertProduct(product: Product) {
  await (await col<Product>("products")).insertOne(compact(product));
}

export async function updateProduct(id: string, data: Partial<Product>) {
  const unset = Object.fromEntries(
    Object.entries(data)
      .filter(([, v]) => v === undefined)
      .map(([k]) => [k, "" as const]),
  );
  await (await col<Product>("products")).updateOne(
    { id },
    { $set: compact(data), ...(Object.keys(unset).length ? { $unset: unset } : {}) },
  );
}

export async function toggleProductField(id: string, field: "featured" | "bestseller" | "inStock") {
  await (await col<Product>("products")).updateOne({ id }, [
    { $set: { [field]: { $not: [`$${field}`] }, updatedAt: new Date().toISOString() } },
  ]);
}

export async function removeProduct(id: string) {
  await (await col<Product>("products")).deleteOne({ id });
}

export async function imageInUse(url: string) {
  return (await (await col<Product>("products")).countDocuments({ images: url }, { limit: 1 })) > 0;
}

/* ---------- enquiries ---------- */

export async function listEnquiries(): Promise<Enquiry[]> {
  return (await col<Enquiry>("enquiries")).find({}, noId).sort({ createdAt: -1 }).toArray();
}

export async function insertEnquiry(enquiry: Enquiry) {
  await (await col<Enquiry>("enquiries")).insertOne({ ...enquiry });
}

export async function patchEnquiry(id: string, patch: Partial<Pick<Enquiry, "status" | "adminNote">>) {
  await (await col<Enquiry>("enquiries")).updateOne(
    { id },
    { $set: { ...compact(patch), updatedAt: new Date().toISOString() } },
  );
}

export async function removeEnquiry(id: string) {
  await (await col<Enquiry>("enquiries")).deleteOne({ id });
}

export async function enquiryStatuses(ids: string[]) {
  return (await (await col<Enquiry>("enquiries"))
    .find({ id: { $in: ids } }, { projection: { _id: 0, id: 1, status: 1, updatedAt: 1 } })
    .toArray()) as Pick<Enquiry, "id" | "status" | "updatedAt">[];
}

/* ---------- messages ---------- */

export async function listMessages(): Promise<ContactMessage[]> {
  return (await col<ContactMessage>("messages")).find({}, noId).sort({ createdAt: -1 }).toArray();
}

export async function insertMessage(message: ContactMessage) {
  await (await col<ContactMessage>("messages")).insertOne({ ...message });
}

export async function patchMessage(id: string, patch: Partial<Pick<ContactMessage, "read">>) {
  await (await col<ContactMessage>("messages")).updateOne({ id }, { $set: patch });
}

export async function removeMessage(id: string) {
  await (await col<ContactMessage>("messages")).deleteOne({ id });
}

/* ---------- dashboard ---------- */

export async function dashboardSnapshot() {
  const [products, enquiries, messages] = await Promise.all([listProducts(), listEnquiries(), listMessages()]);
  return { products, enquiries, messages };
}
