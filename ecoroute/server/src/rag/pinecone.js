import { Pinecone } from "@pinecone-database/pinecone";
import { OpenAIEmbeddings } from "@langchain/openai";
import { PineconeStore } from "@langchain/pinecone";

export async function getStore() {
  if (!process.env.PINECONE_API_KEY) return null;
  const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
  const index = pc.Index(process.env.PINECONE_INDEX || "ecoroute");
  const embeddings = new OpenAIEmbeddings({ model: "text-embedding-3-small" });
  return await PineconeStore.fromExistingIndex(embeddings, { pineconeIndex: index });
}
