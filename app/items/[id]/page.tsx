// app/items/[id]/page.tsx
import { getItems, Item } from "../page";

type Props = { params: Promise<{ id: string }> };

export default async function ItemDetailPage({ params }: Props) {
  const { id } = await params;
  const allItems = await getItems();
  const item = allItems.find(i => i.id === Number(id)) ?? {
    id: Number(id),
    title: "Unbekannt",
    cuisine: "Unbekannt",
    prepTime: 0,
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{item.title}</h1>
      <p className="text-lg">Küche: {item.cuisine}</p>
      <p className="text-gray-600">Zubereitungszeit: {item.prepTime} Minuten</p>
    </div>
  );
}