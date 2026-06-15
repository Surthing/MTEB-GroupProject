// app/page.tsx
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function HomePage() {
  const recentItems = await prisma.item.findMany({
    take: 3,
    orderBy: { id: "desc" },
  });

  return (
    <main className="flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-8">Rezept-Datenbank</h1>
      
      <section className="w-full max-w-2xl mb-8">
        <h2 className="text-2xl font-semibold mb-4">Neueste Rezepte</h2>
        {recentItems.map((item) => (
          <div key={item.id} className="border p-4 mb-2 rounded-lg">
            <h3 className="font-bold">{item.title}</h3>
            <p className="text-gray-600">{item.cuisine} - {item.prepTime} Min.</p>
          </div>
        ))}
      </section>
      
      <Link 
        href="/items" 
        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg"
      >
        Alle Rezepte ansehen
      </Link>
    </main>
  );
}