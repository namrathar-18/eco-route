# EcoRoute — Carbon-Aware AI Travel Planner (Starter)

Multi-modal travel planner with carbon footprint calculations, LLM itinerary optimizer,
RAG sustainability assistant (streamed via SSE), and a Leaflet + Recharts dashboard.

> This is a **runnable starter scaffold**, not a tuned production system. Benchmarks
> and the full 200+ city dataset are not included — wire your own data sources.

## Stack
- **Server**: Node.js, Express, MongoDB (Mongoose), LangChain.js, OpenAI, Pinecone
- **Client**: React + Vite, Leaflet, Recharts, Tailwind
- **Infra**: Docker Compose (api + mongo + web)

## Quick start (Docker)
```bash
cp .env.example .env       # add your OPENAI_API_KEY / PINECONE_API_KEY / CLIMATIQ_API_KEY
docker compose up --build
```
- Web:  http://localhost:5173
- API:  http://localhost:4000

## Without Docker
```bash
# terminal 1
cd server && npm install && npm run dev
# terminal 2
cd client && npm install && npm run dev
```
Make sure a local MongoDB is running on `mongodb://localhost:27017/ecoroute`.

## Endpoints
- `GET  /api/cities` — seeded Indian cities
- `POST /api/routes/search` — `{ from, to }` → flight/train/road options + CO2
- `POST /api/optimize` — LLM suggests lower-emission alternative
- `GET  /api/assistant/stream?q=...` — SSE stream from RAG assistant
- `POST /api/rag/ingest` — index sustainability docs to Pinecone
- `GET  /api/dashboard/summary` — aggregates for charts

## RAG
`server/src/rag/` contains a minimal LangChain + Pinecone pipeline.
Run `POST /api/rag/ingest` once to populate the index from `server/src/data/kb.md`.

## Notes / honest caveats
- Emissions factors in `server/src/data/factors.json` are illustrative defaults; replace
  with Climatiq API calls (adapter stub in `services/climatiq.js`) for verified numbers.
- The "22% CO2 reduction" and "sub-1s TTFT" claims require real data + tuning — not
  promised by this scaffold.
- Auth, rate limiting, and production hardening are out of scope.

