const API = "http://127.0.0.1:8000";

export async function getDashboard() {
  const res = await fetch(`${API}/dashboard`);

  if (!res.ok) {
    throw new Error("Failed to fetch dashboard");
  }

  return await res.json();
}