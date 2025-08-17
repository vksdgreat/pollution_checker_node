export function isValidCity(city, country) {
  if (!city || !country) return false;
  if (typeof city !== "string") return false;

  const cleaned = city.trim().toLowerCase();

  // reject obvious invalid entries
  const invalids = ["n/a", "unknown", "test", "null", "undefined", ""];
  if (invalids.includes(cleaned)) return false;

  // reject if contains digits or special chars
  if (!/^[a-zA-Z\s\-]+$/.test(cleaned)) return false;

  // must be at least 2 chars
  return cleaned.length > 1;
}