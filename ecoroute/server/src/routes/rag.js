import { Router } from "express";
import fs from "node:fs/promises";
import path from "node:path";
import { Document } from "langchain/document";
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
import { getStore } from "../rag/pinecone.js";

const r = Router();
r.post("/ingest", async (_req, res) => {
  const store = await getStore();
  if (!store) return res.status(400).json({ error: "PINECONE_API_KEY missing" });
  const md = await fs.readFile(path.resolve("src/data/kb.md"), "utf8");
  const splitter = new RecursiveCharacterTextSplitter({ chunkSize: 500, chunkOverlap: 50 });
  const docs = await splitter.splitDocuments([new Document({ pageContent: md, metadata: { source: "kb.md" }})]);
  await store.addDocuments(docs);
  res.json({ ingested: docs.length });
});
export default r;
