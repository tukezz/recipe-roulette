# Tapşırıqlar - Recipe Roulette

## 📋 Əsas Tapşırıqlar

### 1. TypeScript Types ✅

```typescript
export interface Recipe {
  id: string;
  name: string;
  category: "breakfast" | "lunch" | "dinner" | "dessert" | "snack";
  ingredients: string[];
  instructions: string[];
  prepTime: number; // minutes
  cookTime: number;
  servings: number;
  difficulty: "easy" | "medium" | "hard";
  rating: number; // 0-5
  imageUrl?: string;
}
```

---

### 2. Controllers ✅

- `getRecipes` - Bütün reseptlər
- `getRandomRecipe` - Random resept
- `getRecipesByCategory` - Kateqoriyaya görə
- `searchByIngredient` - İngredient-ə görə axtar
- `createRecipe` - Yeni resept
- `rateRecipe` - Reseptə rating ver

---

### 3. Random Resept Mənt iqi ✅

Filter-lərlə random seçim:

```typescript
GET /api/recipes/random?category=dinner&difficulty=easy
```

---

### 4. İngredient Axtarış ✅

İstifadəçi əlində olan ingredient-ləri daxil edir:

```typescript
POST /api/recipes/search
{
  "ingredients": ["pomidor", "yumurta", "pendir"]
}
```

Cavab: Bu ingredient-ləri olan reseptlər.

---

### 5. Roulette Animation (Frontend) ✅

CSS animation ilə çarx fırlatma effekti yarat.

---

## 🚀 Əlavə Tapşırıqlar

### 6. Nutrition Info ⭐

Kalori, protein, karb məlumatı

### 7. Shopping List ⭐⭐

Reseptdən avtomatik alış-veriş siyahısı

### 8. Meal Planner ⭐⭐⭐

Həftəlik yemək planı yarat

---

## ✅ Yoxlama

- [ ] Random resept
- [ ] Kateqoriya filtering
- [ ] İngredient search
- [ ] Rating sistemi
- [ ] Roulette animasiyası
