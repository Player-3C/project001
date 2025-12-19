export async function getAbout() {
  const res = await fetch("http://localhost:5000/api/about", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch about");
  }

  return res.json();
}
