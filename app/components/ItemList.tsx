// app/components/ItemList.tsx
"use client";

import Link from "next/link";
import { deleteItem } from "@/app/actions";
import EditItemForm from "@/app/components/EditItemForm";
import { Item } from "../items/page";

export default function ItemList({ items }: { items: Item[] }) {
  async function handleDelete(id: number) {
    await deleteItem(id);
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
      {items.map(item => (
        <div key={item.id} className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
          <Link href={`/items/${item.id}`}>
            <h3 className="text-lg font-semibold text-black">{item.title}</h3>
            <p className="text-gray-600">{item.cuisine}</p>
          </Link>
          <div className="flex gap-2 mt-3">
            <EditItemForm item={item} />
            <button
              onClick={() => handleDelete(item.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm"
            >
              Löschen
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}