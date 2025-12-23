const BASE = process.env.NEXT_PUBLIC_API_URL; // <-- your backend URL


export async function getFooter() {
  const res = await fetch(`${BASE}/api/footer`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch footer");
  }

  return res.json();
}
