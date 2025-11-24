import { Request, Response } from "express";
import { recipes } from "../storage/data";
import { Recipe } from "../types/recipe";
import { v4 as uuid } from "uuid";
import { z } from "zod";
import { CreateRecipeSchema } from "../validators/recipe.validator";

export const getRecipes = (req: Request, res: Response) => {
  res.json(recipes)
}

export const getRecipeById = (req: Request, res: Response) => {
  const found = recipes.find(r => r.id === req.params.id)
  if (!found) return res.status(404).json({ message: "Not found" })
  res.json(found)
}

export const getRandomRecipe = (req: Request, res: Response) => {
  let filtered = recipes.slice()

  const { category, difficulty } = req.query
  if (category) filtered = filtered.filter(r => r.category === String(category))
  if (difficulty) filtered = filtered.filter(r => r.difficulty === String(difficulty))

  if (filtered.length === 0) return res.status(404).json({ message: "No recipes found" })

  const idx = Math.floor(Math.random() * filtered.length)
  res.json(filtered[idx])
}

export const getRecipesByCategory = (req: Request, res: Response) => {
  const category = req.params.category;
  const filtered = recipes.filter(r => r.category === category)
  res.json(filtered)
}

export const searchByIngredient = (req: Request, res: Response) => {
  const body = req.body
  
  if (!body || !Array.isArray(body.ingredients)) {
    return res.status(400).json({ message: "Body must have ingredients: string[]"})
  }
  
  const query: string[] = body.ingredients.map((s: string) => s.toLowerCase())
  
  const matched = recipes.filter(r => 
    r.ingredients.some(i => 
      query.some((q: string) => i.toLowerCase().includes(q))
    )
  )
  
  res.json(matched);
}

export const createRecipe = (req: Request, res: Response) => {
  try {
    const parsed = CreateRecipeSchema.parse(req.body);
    const newRecipe: Recipe = {
      id: uuid(),
      rating: 0,
      ...parsed
    } as Recipe
  
    recipes.push(newRecipe)
    
    res.status(201).json(newRecipe)
  } catch (e) {
    if (e instanceof z.ZodError) {
      return res.status(400).json({ errors: e.flatten() })
    }
    res.status(500).json({ message: "Server error" })
  }
}

export const rateRecipe = (req: Request, res: Response) => {
  const id = req.params.id
  const { rating } = req.body
  
  if (typeof rating !== "number" || rating < 0 || rating > 5) {
    return res.status(400).json({ message: "rating must be 0-5" })
  }
  
  const r = recipes.find(x => x.id === id)
  if (!r) return res.status(404).json({ message: "Not found" })
  
  const currentCount = r.ratingCount || 0
  const currentTotal = r.rating * currentCount
  const newCount = currentCount + 1
  const newTotal = currentTotal + rating
  
  r.rating = Math.round((newTotal / newCount) * 10) / 10
  r.ratingCount = newCount
  
  res.json(r)
}

export const generateShoppingList = (req: Request, res: Response) => {
  console.log("🛒 Shopping list endpoint hit!")
  console.log("Body:", req.body)
  
  const body = req.body

  if (!body || !Array.isArray(body.recipeIds)) {
    return res.status(400).json({ 
      message: "Body must have recipeIds: string[]"
    })
  }
  
  const selectedRecipes = recipes.filter(r => body.recipeIds.includes(r.id))
  
  if (selectedRecipes.length === 0) {
    return res.status(404).json({ message: "No recipes found" })
  }
  
  const allIngredients: string[] = []
  selectedRecipes.forEach(r => {
    allIngredients.push(...r.ingredients)
  })

  const ingredientCount: { [key: string]: number } = {}
  allIngredients.forEach(ing => {
    const cleaned = ing.toLowerCase().trim()
    ingredientCount[cleaned] = (ingredientCount[cleaned] || 0) + 1
  })
  
  const shoppingList = Object.entries(ingredientCount).map(([item, count]) => ({
    ingredient: item,
    count: count,
    recipes: selectedRecipes
      .filter(r => r.ingredients.some(i => i.toLowerCase().includes(item)))
      .map(r => r.name)
  }))
  
  res.json({
    recipes: selectedRecipes.map(r => ({ id: r.id, name: r.name })),
    shoppingList
  })
}

export const generateMealPlan = (req: Request, res: Response) => {
  console.log("📅 Meal plan endpoint hit!")
  console.log("Body:", req.body)
  
  const { days = 7, mealsPerDay = 3 } = req.body
  
  if (days > 7) {
    return res.status(400).json({ 
      message: "Maksimum 7 gün seçə bilərsiniz" 
    })
  }
  
  if (mealsPerDay > 4) {
    return res.status(400).json({ 
      message: "Gündə maksimum 4 yemək seçə bilərsiniz" 
    })
  }
  
  const breakfastRecipes = recipes.filter(r => r.category === "breakfast")
  const lunchRecipes = recipes.filter(r => r.category === "lunch")
  const dinnerRecipes = recipes.filter(r => r.category === "dinner")
  const dessertRecipes = recipes.filter(r => r.category === "dessert")
  
  if (breakfastRecipes.length === 0) {
    return res.status(400).json({ message: "Breakfast resepti yoxdur" })
  }
  if (lunchRecipes.length === 0) {
    return res.status(400).json({ message: "Lunch resepti yoxdur" })
  }
  if (dinnerRecipes.length === 0) {
    return res.status(400).json({ message: "Dinner resepti yoxdur" })
  }
  if (mealsPerDay >= 4 && dessertRecipes.length === 0) {
    return res.status(400).json({ message: "Dessert resepti yoxdur" })
  }
  
  const plan: any[] = []
  
  const dayNames = [
    "Bazar ertəsi", 
    "Çərşənbə axşamı", 
    "Çərşənbə", 
    "Cümə axşamı", 
    "Cümə", 
    "Şənbə", 
    "Bazar"
  ]

  for (let day = 0; day < days; day++) {
    const dayPlan: any = {
      day: dayNames[day] || `Gün ${day + 1}`,
      meals: []
    }
    
    const mealTypes = [
      { type: "breakfast", pool: breakfastRecipes, label: "☀️ Səhər yeməyi" },
      { type: "lunch", pool: lunchRecipes, label: "🌤️ Nahar" },
      { type: "dinner", pool: dinnerRecipes, label: "🌙 Şam yeməyi" },
      { type: "dessert", pool: dessertRecipes, label: "🍰 Desert" }
    ]
    
    for (let meal = 0; meal < mealsPerDay; meal++) {
      const mealType = mealTypes[meal]
      
      if (mealType && mealType.pool.length > 0) {
        const randomIndex = Math.floor(Math.random() * mealType.pool.length);
        const selectedRecipe = mealType.pool[randomIndex];
        
        dayPlan.meals.push({
          mealType: mealType.type,
          mealLabel: mealType.label,
          recipe: selectedRecipe
        })
      }
    }
    
    plan.push(dayPlan)
  }
 
  res.json({ plan, totalDays: days })
}