import React, { useRef, useState } from "react";
import { api } from "../lib/api.js";

export default function Assistant() {
  const [q,setQ]=useState("Why is train better than flight from Delhi to Jaipur?");
  const [out,setOut]=useState("");
  const esRef=useRef(null);

  function ask() {
    setOut("");
    esRef.current?.close();
    const es = new EventSource(api.streamUrl(q));
    esRef.current = es;
    es.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (m.token) setOut(prev=>prev+m.token);
      if (m.done) es.close();
    };
    es.onerror = () => es.close();
  }

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-semibold mb-2">Ask the carbon assistant</h2>
      <div className="flex gap-2 mb-3">
        <input value={q} onChange={e=>setQ(e.target.value)} className="border p-2 rounded flex-1"/>
        <button onClick={ask} className="bg-emerald-600 text-white px-4 rounded">Ask</button>
      </div>
      <pre className="whitespace-pre-wrap bg-emerald-50 p-3 rounded text-sm min-h-[120px]">{out||"..."}</pre>
    </div>
  );
}
