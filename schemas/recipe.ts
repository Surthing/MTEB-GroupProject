// src/schemas/recipe.ts
import { z } from "zod";

// Basis-Schema für beide Aktionen
const RecipeBaseSchema = {
  title: z.string()
    .min(1, "Titel ist erforderlich")
    .max(100, "Titel darf maximal 100 Zeichen haben"),
  cuisine: z.string()
    .min(1, "Küche ist erforderlich")
    .max(50, "Küche darf maximal 50 Zeichen haben"),
  prepTime: z.number()
    .int("Zubereitungszeit muss eine ganze Zahl sein")
    .positive("Zubereitungszeit muss positiv sein")
    .max(1440, "Zubereitungszeit darf maximal 1440 Minuten betragen"),
};

// CREATE: Alle Felder sind erforderlich
export const CreateRecipeSchema = z.object(RecipeBaseSchema);

// UPDATE: Alle Felder sind auch erforderlich (weil sie alle übergeben werden)
export const UpdateRecipeSchema = z.object(RecipeBaseSchema);

// Optional: Typen exportieren
export type CreateRecipeInput = z.infer<typeof CreateRecipeSchema>;
export type UpdateRecipeInput = z.infer<typeof UpdateRecipeSchema>;