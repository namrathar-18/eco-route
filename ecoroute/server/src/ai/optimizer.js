import OpenAI from "openai";
const client = process.env.OPENAI_API_KEY ? new OpenAI() : null;

export async function optimizeItinerary({ from, to, options }) {
  if (!client) {
    const best = [...options].sort((a,b)=>a.co2_kg-b.co2_kg)[0];
    return { suggestion: `Take the ${best.label} (${best.co2_kg} kg CO2) instead of flying.`, best };
  }
  const prompt = `You are an eco-travel advisor. Given options from ${from} to ${to}:\n${
    options.map(o=>`- ${o.label}: ${o.co2_kg} kg CO2 over ${o.distance_km} km`).join("\n")
  }\nRecommend the lowest-emission practical option in 2 sentences.`;
  const r = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
  });
  return { suggestion: r.choices[0].message.content, best: [...options].sort((a,b)=>a.co2_kg-b.co2_kg)[0] };
}
