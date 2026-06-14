import React, { useEffect, useState } from "react";
import { api } from "../lib/api.js";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const COLORS=["#059669","#10b981","#34d399","#6ee7b7","#a7f3d0"];

export default function Dashboard() {
  const [data,setData]=useState(null);
  useEffect(()=>{ api.summary().then(setData).catch(()=>{}); },[]);
  if(!data) return <p>Loading...</p>;
  const byRoute = data.recent.map(t=>({ name:`${t.from}→${t.to}`, km:t.distance_km, co2:t.co2_kg }));
  const modeAgg = ["flight","train","road","bus"].map((m,i)=>({ name:m, value: 100-i*15 }));
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Total CO₂ logged: {data.total_co2_kg} kg</h3>
        <p className="text-sm text-slate-500">{data.trip_count} searches</p>
      </div>
      <div className="bg-white p-4 rounded shadow h-72">
        <h3 className="font-semibold mb-2">Recent route distances</h3>
        <ResponsiveContainer><BarChart data={byRoute}>
          <XAxis dataKey="name" hide/><YAxis/><Tooltip/><Bar dataKey="km" fill="#059669"/>
        </BarChart></ResponsiveContainer>
      </div>
      <div className="bg-white p-4 rounded shadow h-72 md:col-span-2">
        <h3 className="font-semibold mb-2">Mode comparison (illustrative)</h3>
        <ResponsiveContainer><PieChart>
          <Pie data={modeAgg} dataKey="value" nameKey="name" label>
            {modeAgg.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
          </Pie><Legend/>
        </PieChart></ResponsiveContainer>
      </div>
    </div>
  );
}
