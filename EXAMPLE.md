# API Nümunələri - Recipe Roulette

## Base URL: `http://localhost:3004/api`

---

## 🎲 Random Resept

### GET /api/recipes/random

```json
{
  "id": "recipe-1",
  "name": "Qayğanaq",
  "category": "breakfast",
  "ingredients": ["3 yumurta", "duz", "pendir"],
  "instructions": ["Yumurtaları çalxala...", "Tavada bişir..."],
  "prepTime": 5,
  "cookTime": 10,
  "difficulty": "easy",
  "rating": 4.5
}
```

---

## 🔍 İngredient Search

### POST /api/recipes/search

```json
{
  "ingredients": ["yumurta", "pendir"]
}
```

Uğurlar! 🎲
