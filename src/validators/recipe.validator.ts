import { z } from "zod";

export const CreateRecipeSchema = z.object({
  name: z.string().min(1),
  category: z.enum(["breakfast","lunch","dinner","dessert","snack"]),
  ingredients: z.array(z.string()).min(1),
  instructions: z.array(z.string()).min(1),
  prepTime: z.number().nonnegative(),
  cookTime: z.number().nonnegative(),
  servings: z.number().int().positive(),
  difficulty: z.enum(["easy","medium","hard"]),
  imageUrl: z.string().url().optional()
});
