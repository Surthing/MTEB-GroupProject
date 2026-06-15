// prisma/seed.ts
import { prisma } from "@/lib/prisma";

async function main() {
  // Bestehende Daten löschen
  await prisma.item.deleteMany();

  // Testdaten einfügen
  const item1 = await prisma.item.create({
    data: {
      title: "Spaghetti Carbonara",
      cuisine: "Italienisch",
      prepTime: 20,
    },
  });

  const item2 = await prisma.item.create({
    data: {
      title: "Sushi Roll",
      cuisine: "Japanisch",
      prepTime: 30,
    },
  });

  const item3 = await prisma.item.create({
    data: {
      title: "Tacos al Pastor",
      cuisine: "Mexikanisch",
      prepTime: 25,
    },
  });

  console.log("Seed-Daten erstellt:", { item1, item2, item3 });
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());