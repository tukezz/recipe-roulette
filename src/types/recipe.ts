export type Category = "breakfast" | "lunch" | "dinner" | "dessert" | "snack"
export type Difficulty = "easy" | "medium" | "hard"

export interface Recipe {
  id: string
  name: string
  category: Category
  ingredients: string[]
  instructions: string[]
  prepTime: number
  cookTime: number
  servings: number
  difficulty: Difficulty
  rating: number
  imageUrl?: string
  ratingCount?: number 
}
