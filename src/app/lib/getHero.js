const BASE = process.env.NEXT_PUBLIC_API_URL; // <-- your backend URL


export async function getHero() {
  const res = await fetch(`${BASE}/api/hero`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch hero");
  }

  return res.json();
}
