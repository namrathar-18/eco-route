import React, { useEffect, useState } from "react";
import { api } from "../lib/api.js";
import RouteMap from "../components/RouteMap.jsx";

export default function Planner() {
  const [cities,setCities]=useState([]);
  const [from,setFrom]=useState("Delhi");
  const [to,setTo]=useState("Mumbai");
  const [result,setResult]=useState(null);
  const [ai,setAi]=useState(null);
  const [loading,setLoading]=useState(false);

  useEffect(()=>{ api.cities().then(setCities).catch(()=>{}); },[]);

  async function go() {
    setLoading(true); setAi(null);
    const r = await api.search(from,to); setResult(r);
    const o = await api.optimize({ from, to, options: r.options }); setAi(o);
    setLoading(false);
  }

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="bg-white rounded shadow p-4">
        <h2 className="font-semibold mb-2">Plan a trip</h2>
        <div className="flex gap-2 mb-3">
          <select value={from} onChange={e=>setFrom(e.target.value)} className="border p-2 rounded flex-1">
            {cities.map(c=><option key={c.name}>{c.name}</option>)}
          </select>
          <select value={to} onChange={e=>setTo(e.target.value)} className="border p-2 rounded flex-1">
            {cities.map(c=><option key={c.name}>{c.name}</option>)}
          </select>
          <button onClick={go} disabled={loading} className="bg-emerald-600 text-white px-4 rounded">
            {loading?"...":"Search"}
          </button>
        </div>
        {result && (
          <>
            <p className="text-sm text-slate-500 mb-2">Distance: {result.distance_km} km</p>
            <table className="w-full text-sm">
              <thead><tr className="text-left border-b"><th>Mode</th><th>CO₂ (kg)</th></tr></thead>
              <tbody>
                {result.options.sort((a,b)=>a.co2_kg-b.co2_kg).map(o=>(
                  <tr key={o.mode} className="border-b"><td>{o.label}</td><td>{o.co2_kg}</td></tr>
                ))}
              </tbody>
            </table>
            {ai && <div className="mt-3 p-3 bg-emerald-50 rounded text-sm"><b>AI:</b> {ai.suggestion}</div>}
          </>
        )}
      </div>
      <div className="bg-white rounded shadow p-2 h-[420px]">
        <RouteMap from={result?.from} to={result?.to}/>
      </div>
    </div>
  );
}
