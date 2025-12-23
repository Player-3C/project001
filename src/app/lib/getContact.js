const BASE = process.env.NEXT_PUBLIC_API_URL; // <-- your backend URL


export async function getContact() {
  const res = await fetch(`${BASE}/api/contact`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch contact");
  }

  return res.json();
}
