import { Request, Response, NextFunction } from "express";
import { AppError } from "./errorHandler";

export const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const start = Date.now()
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(
      `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`
    )
  })
  next()
}

export const validateRecipeId = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { id } = req.params

  if (!id || typeof id !== "string" || id.trim().length === 0) {
    return next(new AppError("Yanlış resept ID formatı", 400))
  }
  
  next()
}


export const validateCategory = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { category } = req.params;
  const validCategories = ["breakfast", "lunch", "dinner", "dessert", "snack"]
  
  if (!validCategories.includes(category)) {
    return next(
      new AppError(
        `Yanlış kateqoriya. Mövcud kateqoriyalar: ${validCategories.join(", ")}`,
        400
      )
    )
  }
  
  next()
}


export const validateRating = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { rating } = req.body

  if (typeof rating !== "number" || rating < 0 || rating > 5) {
    return next(
      new AppError("Reytinq 0 ilə 5 arasında olmalıdır", 400)
    )
  }
  
  next()
}


export const validateRandomQuery = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { category, difficulty } = req.query;
  
  const validCategories = ["breakfast", "lunch", "dinner", "dessert", "snack"];
  const validDifficulties = ["easy", "medium", "hard"];
 
  if (category && !validCategories.includes(String(category))) {
    return next(
      new AppError(
        `Yanlış kateqoriya. Mövcud: ${validCategories.join(", ")}`,
        400
      )
    )
  }

  if (difficulty && !validDifficulties.includes(String(difficulty))) {
    return next(
      new AppError(
        `Yanlış çətinlik. Mövcud: ${validDifficulties.join(", ")}`,
        400
      )
    )
  }
  
  next()
}

export const validateIngredientsSearch = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { ingredients } = req.body
  
  if (!ingredients || !Array.isArray(ingredients)) {
    return next(
      new AppError("Body-də ingredients: string[] olmalıdır", 400)
    )
  }
 
  if (ingredients.length === 0) {
    return next(
      new AppError("Ən azı 1 ingredient göstərilməlidir", 400)
    )
  }

  const allStrings = ingredients.every((i) => typeof i === "string")
  if (!allStrings) {
    return next(
      new AppError("Bütün ingredientlər string tipində olmalıdır", 400)
    )
  }
  
  next()
}


export const validateShoppingList = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { recipeIds } = req.body
  
  if (!recipeIds || !Array.isArray(recipeIds)) {
    return next(
      new AppError("Body-də recipeIds: string[] olmalıdır", 400)
    )
  }
  
  if (recipeIds.length === 0) {
    return next(
      new AppError("Ən azı 1 resept ID göstərilməlidir", 400)
    )
  }
  
  next()
}


export const validateMealPlan = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { days, mealsPerDay } = req.body

  if (days !== undefined) {
    if (typeof days !== "number" || days < 1 || days > 7) {
      return next(
        new AppError("Gun sayi 1-7 arasinda olmalidir", 400)
      )
    }
  }
  
  if (mealsPerDay !== undefined) {
    if (typeof mealsPerDay !== "number" || mealsPerDay < 1 || mealsPerDay > 4) {
      return next(
        new AppError("Gunluk yemek sayi 1-4 arasinda olmalidir", 400)
      )
    }
  }
  
  next()
}

const requestCounts = new Map<string, { count: number; resetTime: number }>()


export const rateLimiter = (maxRequests: number, windowMs: number) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || "unknown"
    const now = Date.now()
    const record = requestCounts.get(ip)
    
    if (!record || now > record.resetTime) {
      requestCounts.set(ip, {
        count: 1,
        resetTime: now + windowMs,
      });
      return next()
    }
    
    if (record.count >= maxRequests) {
      return next(
        new AppError(
          "Çox sayda sorğu göndərdiniz. Zəhmət olmasa bir az gözləyin",
          429
        )
      )
    }

    record.count++
    next()
  }
}