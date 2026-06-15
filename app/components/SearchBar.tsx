"use client";

import { useState } from "react";

export default function SearchBar() {
  const [term, setTerm] = useState("");

  return (
    <input
      value={term}
      onChange={e => setTerm(e.target.value)}
      placeholder="Suchen..."
      className="border rounded-lg px-4 py-2 w-full"
    />
  );
}