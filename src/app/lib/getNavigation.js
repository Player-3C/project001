const BASE = process.env.NEXT_PUBLIC_API_URL; // <-- your backend URL


export async function getNavigation() {
  const res = await fetch(`${BASE}/api/navigation`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch navigation");
  }

  return res.json();
}
