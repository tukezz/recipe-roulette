import { Router } from "express";
import {
  getRecipes,
  getRandomRecipe,
  getRecipesByCategory,
  searchByIngredient,
  createRecipe,
  getRecipeById,
  rateRecipe,
  generateShoppingList,
  generateMealPlan
} from "../controllers/recipes.controllers";
import {
  validateRecipeId,
  validateCategory,
  validateRating,
  validateRandomQuery,
  validateIngredientsSearch,
  validateShoppingList,
  validateMealPlan
} from "../middlewares/request.middleware";

const router = Router()

router.get("/", getRecipes)

router.get("/random", validateRandomQuery, getRandomRecipe)

router.get("/category/:category", validateCategory, getRecipesByCategory)

router.post("/search", validateIngredientsSearch, searchByIngredient)
router.post("/", createRecipe);
router.post("/shopping-list", validateShoppingList, generateShoppingList)
router.post("/meal-plan", validateMealPlan, generateMealPlan)

router.get("/:id", validateRecipeId, getRecipeById)
router.patch("/:id/rate", validateRecipeId, validateRating, rateRecipe)

export default router;