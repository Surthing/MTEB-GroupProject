// src/components/EditItemForm.tsx
"use client";

import { updateItem } from "@/app/actions";
import { useState } from "react";
import type { Item } from "@/app/items/page";

export default function EditItemForm({ item }: { item: Item }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(item.title);
  const [cuisine, setCuisine] = useState(item.cuisine);
  const [prepTime, setPrepTime] = useState(item.prepTime.toString());

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await updateItem(item.id, title, cuisine, parseInt(prepTime));
    setIsEditing(false);
  }

  if (!isEditing) {
    return (
      <button
        onClick={() => setIsEditing(true)}
        className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
      >
        Bearbeiten
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-96 space-y-4">
        <h3 className="text-xl font-bold">Rezept bearbeiten</h3>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="w-full border rounded-lg px-4 py-2"
          required
        />
        <input
          value={cuisine}
          onChange={e => setCuisine(e.target.value)}
          className="w-full border rounded-lg px-4 py-2"
          required
        />
        <input
          type="number"
          value={prepTime}
          onChange={e => setPrepTime(e.target.value)}
          className="w-full border rounded-lg px-4 py-2"
          required
        />
        <div className="flex gap-2">
          <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded-lg">
            Speichern
          </button>
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="bg-gray-500 text-white px-4 py-2 rounded-lg"
          >
            Abbrechen
          </button>
        </div>
      </div>
    </form>
  );
}