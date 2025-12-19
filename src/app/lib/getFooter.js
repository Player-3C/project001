export async function getFooter() {
  const res = await fetch("http://localhost:5000/api/footer", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch footer");
  }

  return res.json();
}
