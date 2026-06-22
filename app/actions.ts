// src/app/actions.ts
"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { CreateRecipeSchema, UpdateRecipeSchema } from "@/schemas/recipe";

// READ: Alle Items laden
export async function getItems() {
  return prisma.item.findMany({
    orderBy: { id: "desc" },
  });
}

// READ: Einzelnes Item laden
export async function getItem(id: number) {
  return prisma.item.findUnique({
    where: { id },
  });
}

// CREATE: Neues Item erstellen
export async function createItem(title: string, cuisine: string, prepTime: number) {
  // Validierung mit Zod
  const validated = CreateRecipeSchema.parse({ title, cuisine, prepTime });
  
  await prisma.item.create({
    data: validated,
  });
  revalidatePath("/items"); // Seite aktualisieren!
}

// UPDATE: Item aktualisieren
export async function updateItem(id: number, title: string, cuisine: string, prepTime: number) {
  // Validierung mit Zod
  const validated = UpdateRecipeSchema.parse({ title, cuisine, prepTime });
  
  await prisma.item.update({
    where: { id },
    data: validated,
  });
  revalidatePath("/items");
}

// DELETE: Item löschen
export async function deleteItem(id: number) {
  await prisma.item.delete({
    where: { id },
  });
  revalidatePath("/items");
}