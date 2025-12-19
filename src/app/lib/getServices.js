export async function getServices() {
  const res = await fetch("http://localhost:5000/api/services", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch services");
  }

  return res.json();
}
