# 📚 Recipe Roulette - Əlavə Resurslar və Kömək

## Xüsusi Texnologiyalar və Konseptlər

### 1. Random Selection

- **Random Recipe Picker** - Təsadüfi resept seçmə
- **Category Filter** - Kateqoriyaya görə filter
- **Spin Animation** - Roulette animasiyası (CSS)

### 2. Recipe Management

- **Ingredients List** - Array of ingredients
- **Difficulty Levels** - Easy, Medium, Hard
- **Cooking Time** - Preparation + cooking time

## 🔗 Faydalı Linklər

### Random Logic

- [Math.random()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random)
- [Array Random Element](https://stackoverflow.com/questions/4550505/getting-a-random-value-from-a-javascript-array)

### CSS Animations

- [CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)
- [Spin Animation](https://www.w3schools.com/howto/howto_css_spin.asp)

## 💡 İpuçları

```typescript
// Random resept seçmək
function getRandomRecipe(recipes: Recipe[]): Recipe {
  const randomIndex = Math.floor(Math.random() * recipes.length);
  return recipes[randomIndex];
}

// Kateqoriyaya görə filter
const filtered = recipes.filter((r) => r.category === "Breakfast");
```

## ❓ Tez-tez Verilən Suallar

**S: Spin animasiyası necə işləyir?**  
C: CSS `@keyframes` və `animation` istifadə edin. Roulette görsəli fırlatmaq effekti yaradın.

**S: Eyni resept 2 dəfə çıxa bilərmi?**  
C: Bəli, `Math.random()` təsadüfidir. Əgər istəmirsinizsə, shown recipes array-i saxlayın.

**S: Resept məlumatlarını haradan götürüm?**  
C: Sadə başlamaq üçün backend-də hard-coded array yazın. Bonus: external API istifadə edin.

**S: Filter və random eyni vaxtda işləyirmi?**  
C: Bəli! Əvvəlcə filter, sonra filtered array-dən random seçin.

Uğurlar! 🍳
