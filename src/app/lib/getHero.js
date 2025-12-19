export async function getHero() {
  const res = await fetch("http://localhost:5000/api/hero", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch hero");
  }

  return res.json();
}
