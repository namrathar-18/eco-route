import { Router } from "express";
import OpenAI from "openai";
import { getStore } from "../rag/pinecone.js";

const r = Router();
const openai = process.env.OPENAI_API_KEY ? new OpenAI() : null;

r.get("/stream", async (req, res) => {
  const q = String(req.query.q || "");
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  const send = (data) => res.write(`data: ${JSON.stringify(data)}\n\n`);

  let context = "";
  const store = await getStore();
  if (store) {
    const hits = await store.similaritySearch(q, 4);
    context = hits.map((h,i)=>`[${i+1}] ${h.pageContent}`).join("\n");
    send({ sources: hits.map(h=>h.metadata) });
  }

  if (!openai) { send({ token: "OpenAI key not set. Echo: " + q }); send({ done: true }); return res.end(); }

  const stream = await openai.chat.completions.create({
    model: "gpt-4o-mini", stream: true,
    messages: [
      { role: "system", content: "Carbon-aware travel assistant. Cite sources as [1],[2] when relevant." },
      { role: "user", content: `Context:\n${context}\n\nQuestion: ${q}` },
    ],
  });
  for await (const chunk of stream) {
    const t = chunk.choices?.[0]?.delta?.content;
    if (t) send({ token: t });
  }
  send({ done: true }); res.end();
});
export default r;
