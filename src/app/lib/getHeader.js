const BASE = process.env.NEXT_PUBLIC_API_URL; // <-- your backend URL


export async function getHeader() {
  const res = await fetch(`${BASE}/api/header`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch header");
  }

  return res.json();
}
