import React, { useState } from "react";
import Planner from "./pages/Planner.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Assistant from "./pages/Assistant.jsx";

export default function App() {
  const [tab, setTab] = useState("plan");
  return (
    <div className="min-h-screen bg-emerald-50 text-slate-800">
      <header className="bg-emerald-700 text-white p-4 flex items-center gap-6">
        <h1 className="text-xl font-bold">EcoRoute</h1>
        <nav className="flex gap-3 text-sm">
          {["plan","dashboard","assistant"].map(t=>(
            <button key={t} onClick={()=>setTab(t)}
              className={`px-3 py-1 rounded ${tab===t?"bg-white text-emerald-700":"hover:bg-emerald-600"}`}>
              {t}
            </button>
          ))}
        </nav>
      </header>
      <main className="p-4 max-w-6xl mx-auto">
        {tab==="plan" && <Planner/>}
        {tab==="dashboard" && <Dashboard/>}
        {tab==="assistant" && <Assistant/>}
      </main>
    </div>
  );
}
