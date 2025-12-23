const BASE = process.env.NEXT_PUBLIC_API_URL; // <-- your backend URL


export async function getServices() {
  const res = await fetch(`${BASE}/api/services`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch services");
  }

  return res.json();
}
