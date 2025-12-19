export async function getHeader() {
  const res = await fetch("http://localhost:5000/api/header", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch header");
  }

  return res.json();
}
