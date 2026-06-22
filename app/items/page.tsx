// app/items/page.tsx — Server Component (Standard!)
import SearchBar from "@/app/components/SearchBar";
import ItemList from "@/app/components/ItemList";
import NewItemModal from "@/app/components/NewItemModal";
import { prisma } from "@/lib/prisma";

export type Item = {
  id: number;
  title: string;
  cuisine: string;
  prepTime: number;
};

export async function getItems(): Promise<Item[]> {
  return prisma.item.findMany({
    orderBy: { id: "asc" },
  });
}

export default async function ItemsPage() {
  const allItems = await getItems();

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Alle Einträge</h1>
      <NewItemModal />
      <SearchBar />
      <ItemList items={allItems} />
    </>
  );
}