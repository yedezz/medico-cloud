"use client";

import { useState } from "react";

type Patient = {
  id: number;
  nom: string;
  prenom: string;
  dateNaissance: string;
};

type Analyse = {
  id: number;
  patientId: number;
  nomAnalyse: string;
  fichier?: File | null;
};

export default function Page() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [analyses, setAnalyses] = useState<Analyse[]>([]);

  // Form states
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [dateNaissance, setDateNaissance] = useState("");

  const [selectedPatient, setSelectedPatient] = useState<number | null>(null);
  const [nomAnalyse, setNomAnalyse] = useState("");

  const addPatient = () => {
    if (!nom || !prenom || !dateNaissance) return alert("Champs incomplets");

    const newPatient: Patient = {
      id: Date.now(),
      nom,
      prenom,
      dateNaissance,
    };

    setPatients([...patients, newPatient]);

    setNom("");
    setPrenom("");
    setDateNaissance("");
  };

  const addAnalyse = () => {
    if (!selectedPatient || !nomAnalyse) return alert("Champs incomplets");

    const nouvelleAnalyse: Analyse = {
      id: Date.now(),
      patientId: selectedPatient,
      nomAnalyse,
      fichier: null,
    };

    setAnalyses([...analyses, nouvelleAnalyse]);
    setNomAnalyse("");
  };

  const uploadResult = (analyseId: number, file: File) => {
    setAnalyses((prev) =>
      prev.map((a) =>
        a.id === analyseId ? { ...a, fichier: file } : a
      )
    );
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Interface Laboratoire</h1>

      {/* SECTION 1 : AJOUT PATIENT */}
      <section className="mb-10 p-4 border rounded">
        <h2 className="text-xl font-semibold mb-4">Ajouter un patient</h2>

        <div className="grid grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="Nom"
            className="border p-2 rounded"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
          />

          <input
            type="text"
            placeholder="Prénom"
            className="border p-2 rounded"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
          />

          <input
            type="date"
            className="border p-2 rounded"
            value={dateNaissance}
            onChange={(e) => setDateNaissance(e.target.value)}
          />
        </div>

        <button
          onClick={addPatient}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Ajouter le patient
        </button>
      </section>

      {/* SECTION 2 : PRÉPARATION ANALYSES */}
      <section className="mb-10 p-4 border rounded">
        <h2 className="text-xl font-semibold mb-4">Préparer les analyses</h2>

        <select
          className="border p-2 rounded mb-3 w-full"
          onChange={(e) => setSelectedPatient(Number(e.target.value))}
        >
          <option value="">Sélectionner un patient</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nom} {p.prenom}
            </option>
          ))}
        </select>

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Nom de l'analyse (ex : Hémogramme)"
            className="border p-2 rounded w-full"
            value={nomAnalyse}
            onChange={(e) => setNomAnalyse(e.target.value)}
          />

          <button
            onClick={addAnalyse}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Ajouter
          </button>
        </div>
      </section>

      {/* SECTION 3 : UPLOAD RESULTATS */}
      <section className="p-4 border rounded">
        <h2 className="text-xl font-semibold mb-4">Uploader les résultats</h2>

        {analyses.length === 0 && <p>Aucune analyse créée.</p>}

        {analyses.map((a) => {
          const patient = patients.find((p) => p.id === a.patientId);

          return (
            <div key={a.id} className="mb-4 p-3 border rounded">
              <p>
                <strong>Patient :</strong> {patient?.nom} {patient?.prenom}
              </p>
              <p>
                <strong>Analyse :</strong> {a.nomAnalyse}
              </p>

              <input
                type="file"
                className="mt-2"
                onChange={(e) =>
                  e.target.files && uploadResult(a.id, e.target.files[0])
                }
              />

              {a.fichier && (
                <p className="text-green-600 mt-2">
                  Fichier : {a.fichier.name} ✔
                </p>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
