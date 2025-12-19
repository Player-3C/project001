export async function getTestimonial() {
  const res = await fetch("http://localhost:5000/api/testimonial", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch testimonial");
  }

  return res.json();
}
