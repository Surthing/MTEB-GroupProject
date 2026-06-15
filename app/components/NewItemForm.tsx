// src/components/NewItemForm.tsx
"use client";

import { createItem } from "@/app/actions";
import { useState } from "react";

export default function NewItemForm() {
  const [title, setTitle] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [prepTime, setPrepTime] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await createItem(title, cuisine, parseInt(prepTime)); // Server Action direkt aufrufen!
    setTitle("");
    setCuisine("");
    setPrepTime("");
  }

  return (
    <form onSubmit={handleSubmit} className="bg-gray-50 rounded-lg p-6 mb-8 space-y-4">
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
      <button type="submit" className="bg-blue-500 text-white px-6 py-2 rounded-lg">
        Rezept hinzufügen
      </button>
    </form>
  );
}