export async function getContact() {
  const res = await fetch("http://localhost:5000/api/contact", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch contact");
  }

  return res.json();
}
