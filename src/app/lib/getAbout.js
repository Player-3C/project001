const BASE = process.env.NEXT_PUBLIC_API_URL; // <-- your backend URL


export async function getAbout() {
  const res = await fetch(`${BASE}/api/about`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch about");
  }

  return res.json();
}
