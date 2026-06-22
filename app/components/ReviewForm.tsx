// app/components/ReviewForm.tsx
"use client";

import { createReview } from "@/app/actions";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ReviewForm() {
  const router = useRouter();
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (isSubmitting) return;

    if (!text.trim()) {
      setError("Bitte gib einen Kommentar ein.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const result = await createReview(text, name);

      if (!result.success) {
        setError(result.message);
        return;
      }

      setText("");
      setName("");
      router.refresh();
    } catch {
      setError("Die Rezension konnte nicht gespeichert werden. Bitte versuche es erneut.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-gray-50 rounded-lg p-6 mb-8 space-y-4">
      <div>
        <label htmlFor="review-text" className="block font-semibold mb-2">
          Kommentar
        </label>
        <textarea
          id="review-text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Schreibe deine Rezension..."
          className="w-full border rounded-lg px-4 py-2 min-h-32"
        />
      </div>

      <div>
        <label htmlFor="review-name" className="block font-semibold mb-2">
          Name
        </label>
        <input
          id="review-name"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Dein Name (optional)"
          className="w-full border rounded-lg px-4 py-2"
        />
      </div>

      {error && <p className="text-red-600 text-sm" aria-live="polite">{error}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white px-6 py-2 rounded-lg"
      >
        {isSubmitting ? "Wird gespeichert..." : "Rezension hinzufügen"}
      </button>
    </form>
  );
}