const BASE = import.meta.env.VITE_API_URL || "http://localhost:4000";
export const api = {
  cities: () => fetch(`${BASE}/api/cities`).then(r=>r.json()),
  search: (from,to) => fetch(`${BASE}/api/routes/search`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({from,to})}).then(r=>r.json()),
  optimize: (body) => fetch(`${BASE}/api/optimize`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)}).then(r=>r.json()),
  summary: () => fetch(`${BASE}/api/dashboard/summary`).then(r=>r.json()),
  streamUrl: (q) => `${BASE}/api/assistant/stream?q=${encodeURIComponent(q)}`,
};
