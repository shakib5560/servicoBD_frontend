const BASE_URL = "http://127.0.0.1:8000/hero";

export async function getHero() {
  const res = await fetch(BASE_URL, { cache: "no-store" });

  if (!res.ok) {
    throw new Error("Failed to fetch hero data");
  }

  const list = await res.json();

  // If backend returns empty list
  if (!Array.isArray(list) || list.length === 0) {
    return null;
  }

  // Sort by ID (in case backend doesn't return sorted)
  const latest = list.sort((a, b) => b.id - a.id)[0];

  return latest;
}
