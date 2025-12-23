const BASE = process.env.NEXT_PUBLIC_API_URL; // <-- your backend URL


export async function getTestimonial() {
  const res = await fetch(`${BASE}/api/testimonial`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch testimonial");
  }

  return res.json();
}
