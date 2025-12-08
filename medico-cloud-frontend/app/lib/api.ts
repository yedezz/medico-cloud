// /lib/api.ts
export async function getUserByEmail(email: string) {
  // construit l’URL avec paramètre de requête
  const url = new URL("http://localhost:3001/users/user");
  url.searchParams.append("email", email);

  const res = await fetch(url.toString(), {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `Erreur HTTP ${res.status}`);
  }

  return res.json();
}
