// app/components/NewItemModal.tsx
"use client";

import { createItem } from "@/app/actions";
import { useState } from "react";

export default function NewItemModal() {
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [prepTime, setPrepTime] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await createItem(title, cuisine, parseInt(prepTime));
    setTitle("");
    setCuisine("");
    setPrepTime("");
    setIsAdding(false);
  }

  if (!isAdding) {
    return (
      <div className="mb-4">
        <button
          onClick={() => setIsAdding(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Neuen Eintrag hinzufügen
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-96 space-y-4">
        <h3 className="text-xl font-bold">Neues Rezept hinzufügen</h3>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Titel"
          className="w-full border rounded-lg px-4 py-2"
          required
        />
        <input
          value={cuisine}
          onChange={e => setCuisine(e.target.value)}
          placeholder="Küche (z.B. Italienisch)"
          className="w-full border rounded-lg px-4 py-2"
          required
        />
        <input
          type="number"
          value={prepTime}
          onChange={e => setPrepTime(e.target.value)}
          placeholder="Zubereitungszeit (Min.)"
          className="w-full border rounded-lg px-4 py-2"
          required
        />
        <div className="flex gap-2">
          <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded-lg">
            Speichern
          </button>
          <button
            type="button"
            onClick={() => setIsAdding(false)}
            className="bg-gray-500 text-white px-4 py-2 rounded-lg"
          >
            Abbrechen
          </button>
        </div>
      </div>
    </form>
  );
}
