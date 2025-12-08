"use client";

import { useState } from "react";

type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
};

type CreatePayload = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: string;
};

export default function AdminPage() {
  const [email, setEmail] = useState("");
  const [searching, setSearching] = useState(false);
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");
  const [creating, setCreating] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearching(true);
    setError(null);
    setUser(undefined);

    try {
      const res = await fetch(`http://localhost:3001/users/by-email?email=${encodeURIComponent(email)}`);
      if (res.ok) {
        const u: User = await res.json();
        setUser(u);
      } else if (res.status === 404) {
        // utilisateur non trouvé
        setUser(null);
      } else {
        const err = await res.text();
        throw new Error(err || "Erreur serveur");
      }
    } catch (err: any) {
      setError(err.message || "Erreur inconnue");
    } finally {
      setSearching(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setError(null);

    const payload: CreatePayload = { firstName, lastName, email, password, role };

    try {
      const res = await fetch("http://localhost:3001/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.text();
        throw new Error(err || "Erreur création");
      }

      const newUser = await res.json();
      setUser(newUser);
    } catch (err: any) {
      setError(err.message || "Erreur inconnue");
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl mb-4">Rechercher un utilisateur par email</h1>

      <form onSubmit={handleSearch} className="flex gap-2 mb-4">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          className="border p-2 rounded flex-1"
        />
        <button type="submit" className="bg-blue-600 text-white p-2 rounded" disabled={searching}>
          {searching ? "Recherche…" : "Rechercher"}
        </button>
      </form>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      {user !== undefined && (
        user ? (
          // Utilisateur trouvé — affichage tableau
          <div className="border p-4 rounded mb-4">
            <h2 className="font-semibold mb-2">Utilisateur trouvé :</h2>
            <table className="w-full border">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border p-2">ID</th>
                  <th className="border p-2">Prénom</th>
                  <th className="border p-2">Nom</th>
                  <th className="border p-2">Email</th>
                  <th className="border p-2">Rôle</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-2">{user.id}</td>
                  <td className="border p-2">{user.firstName}</td>
                  <td className="border p-2">{user.lastName}</td>
                  <td classList="border p-2">{user.email}</td>
                  <td className="border p-2">{user.role}</td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          // Utilisateur non trouvé — formulaire de création
          <div className="border p-4 rounded">
            <h2 className="font-semibold mb-2">Utilisateur non trouvé — créer un nouvel utilisateur</h2>
            <form onSubmit={handleCreate} className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Prénom"
                value={firstName}
                onChange={e => setFirstName(e.target.value)}
                required
                className="border p-2 rounded"
              />
              <input
                type="text"
                placeholder="Nom"
                value={lastName}
                onChange={e => setLastName(e.target.value)}
                required
                className="border p-2 rounded"
              />
              <input
                type="password"
                placeholder="Mot de passe"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="border p-2 rounded"
              />
              <select value={role} onChange={e => setRole(e.target.value)} className="border p-2 rounded">
                <option value="patient">Patient</option>
                <option value="laboratory">Laboratory</option>
              </select>
              <button type="submit" className="bg-green-600 text-white p-2 rounded" disabled={creating}>
                {creating ? "Création…" : "Créer l'utilisateur"}
              </button>
            </form>
          </div>
        )
      )}
    </div>
  );
}
