import axios from "axios";
import { isValidCity } from "../utils/validators.js";
import { getWikiDescription } from "./wikiService.js";

let cachedToken = null;
let tokenExpiry = null;

/**
 * Get a valid auth token (refresh if expired)
 */
async function getAuthToken() {
  const now = Date.now();

  if (cachedToken && tokenExpiry && now < tokenExpiry) {
    return cachedToken;
  }

  try {
    const response = await axios.post(`${process.env.BASE_URL}/auth/login`, {
      username: process.env.API_USER,
      password: process.env.API_PASS,
    });

    const { token, expiresIn } = response.data;
    cachedToken = token;
    tokenExpiry = now + (expiresIn - 5) * 1000; // refresh 5s early for safety

    return cachedToken;
  } catch (err) {
    console.error("Failed to login:", err.message);
    throw new Error("Authentication failed");
  }
}

/**
 * Fetch polluted cities for a given country
 */
export async function getCities(country = "PL") {
  try {
    const token = await getAuthToken();

    const response = await axios.get(`${process.env.BASE_URL}/pollution?country=${country}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const rawData = response.data.results;

    // Normalize + filter
    const validCities = rawData
      .filter((item) => isValidCity(item.name, country))
      .map((item) => ({
        city: item.name.trim(),
        country,
        pollution: item.pollution,
      }));

    // Enrich with Wikipedia
    const results = [];
    for (const city of validCities) {
      const desc = await getWikiDescription(city.city);
      results.push({ ...city, description: desc });
    }

    return results;
  } catch (err) {
    console.error("Error fetching cities:", err.message);
    throw new Error("Failed to fetch pollution data");
  }
}