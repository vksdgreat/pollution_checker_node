import axios from "axios";
import NodeCache from "node-cache";

const cache = new NodeCache({ stdTTL: 86400 }); // 1 day cache

export async function getWikiDescription(city) {
  const cached = cache.get(city);
  if (cached) return cached;

  try {
    const url = `https://api.wikimedia.org/core/v1/wikipedia/en/page/${encodeURIComponent(city)}/description`;
    const res = await axios.get(url);
    console.log(res.data);
    const description = res.data.description || "No description found";
    cache.set(city, description);
    return description;
  } catch (err) {
    console.warn(`Wikipedia lookup failed for ${city}`);
    return "No description found";
  }
}