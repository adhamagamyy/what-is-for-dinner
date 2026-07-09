// 1. Recipe Data
const recipes = [
  {
    name: "Creamy Spaghetti Carbonara",
    image:
      "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=800&auto=format&fit=crop",
    rating: "4.8 (234 reviews)",
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Italian",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    showExtendedTimeWarning: false,
    warningText:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta water",
    ],
    instructions: [
      "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
      "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
      "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
      "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
      "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
      "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!",
    ],
    nutrition: [
      {
        name: "Calories",
        value: "520 kcal",
        icon: "fa-fire",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Protein",
        value: "28g",
        icon: "fa-dumbbell",
        color: "text-primary",
        bg: "bg-primary-subtle",
      },
      {
        name: "Carbs",
        value: "62g",
        icon: "fa-wheat-awn",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Fat",
        value: "18g",
        icon: "fa-droplet",
        color: "text-danger",
        bg: "bg-danger-subtle",
      },
    ],
    tips: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Work quickly when mixing eggs with hot pasta to avoid scrambling",
      "Reserve extra pasta water - it's the secret to perfect creaminess",
      "Freshly grated cheese makes all the difference in flavor",
      "Never add cream - authentic carbonara is made with eggs only",
    ],
  },
  {
    name: "Honey Garlic Salmon",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=800&auto=format&fit=crop",
    rating: "4.9 (187 reviews)",
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    difficulty: "Easy",
    cuisine: "Seafood",
    description: "Pan-seared salmon with a sweet and savory glaze",
    showExtendedTimeWarning: false,
    warningText:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "2 salmon fillets (6oz each)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for garnish",
      "Green onions, sliced",
    ],
    instructions: [
      "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
      "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
      "Heat olive oil in a large skillet over medium-high heat.",
      "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
      "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
      "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice.",
    ],
    nutrition: [
      {
        name: "Calories",
        value: "380 kcal",
        icon: "fa-fire",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Protein",
        value: "35g",
        icon: "fa-dumbbell",
        color: "text-primary",
        bg: "bg-primary-subtle",
      },
      {
        name: "Carbs",
        value: "28g",
        icon: "fa-wheat-awn",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Fat",
        value: "14g",
        icon: "fa-droplet",
        color: "text-danger",
        bg: "bg-danger-subtle",
      },
    ],
    tips: [
      "Don't overcook salmon - it should be slightly pink in the center",
      "Use wild-caught salmon for best flavor and nutrition",
      "Let the sauce caramelize slightly for deeper flavor",
      "Pair with steamed broccoli or asparagus for a complete meal",
    ],
  },
  {
    name: "Thai Green Curry",
    image:
      "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=800&auto=format&fit=crop",
    rating: "4.7 (312 reviews)",
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    difficulty: "Intermediate",
    cuisine: "Asian",
    description: "Vibrant and aromatic curry with vegetables and coconut milk",
    showExtendedTimeWarning: false,
    warningText:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves",
    ],
    instructions: [
      "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
      "Add half the coconut milk and stir to combine with the curry paste.",
      "Add sliced chicken and cook until no longer pink, about 5 minutes.",
      "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
      "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
      "Stir in fresh Thai basil leaves. Serve hot with jasmine rice.",
    ],
    nutrition: [
      {
        name: "Calories",
        value: "420 kcal",
        icon: "fa-fire",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Protein",
        value: "26g",
        icon: "fa-dumbbell",
        color: "text-primary",
        bg: "bg-primary-subtle",
      },
      {
        name: "Carbs",
        value: "22g",
        icon: "fa-wheat-awn",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Fat",
        value: "26g",
        icon: "fa-droplet",
        color: "text-danger",
        bg: "bg-danger-subtle",
      },
    ],
    tips: [
      "Adjust spice level by using more or less curry paste",
      "Add vegetables in stages based on cooking time needed",
      "Fresh Thai basil is essential for authentic flavor",
      "Use full-fat coconut milk for richest, creamiest sauce",
    ],
  },
  {
    name: "Classic Beef Burger",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
    rating: "4.6 (421 reviews)",
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    description: "Juicy homemade burger with all the fixings",
    showExtendedTimeWarning: false,
    warningText:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "500g ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion, sliced",
      "Pickles",
      "Burger sauce or condiments",
    ],
    instructions: [
      "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
      "Season patties generously with salt and pepper on both sides.",
      "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
      "Add cheese slices in the last minute of cooking and cover to melt.",
      "Toast burger buns lightly on the grill or in a pan.",
      "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce.",
    ],
    nutrition: [
      {
        name: "Calories",
        value: "650 kcal",
        icon: "fa-fire",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Protein",
        value: "38g",
        icon: "fa-dumbbell",
        color: "text-primary",
        bg: "bg-primary-subtle",
      },
      {
        name: "Carbs",
        value: "42g",
        icon: "fa-wheat-awn",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Fat",
        value: "35g",
        icon: "fa-droplet",
        color: "text-danger",
        bg: "bg-danger-subtle",
      },
    ],
    tips: [
      "Don't press down on burgers while cooking - keeps them juicy",
      "Make indent in center to prevent burger from puffing up",
      "Let patties rest for 2-3 minutes before serving",
      "Toast buns for better texture and flavor",
    ],
  },
  {
    name: "Mediterranean Quinoa Bowl",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop",
    rating: "4.5 (156 reviews)",
    prepTime: 20,
    cookTime: 35,
    servings: 2,
    difficulty: "Easy",
    cuisine: "Mediterranean",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    showExtendedTimeWarning: true,
    warningText:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing",
    ],
    instructions: [
      "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
      "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing.",
    ],
    nutrition: [
      {
        name: "Calories",
        value: "480 kcal",
        icon: "fa-fire",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Protein",
        value: "18g",
        icon: "fa-dumbbell",
        color: "text-primary",
        bg: "bg-primary-subtle",
      },
      {
        name: "Carbs",
        value: "58g",
        icon: "fa-wheat-awn",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Fat",
        value: "20g",
        icon: "fa-droplet",
        color: "text-danger",
        bg: "bg-danger-subtle",
      },
    ],
    tips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein",
    ],
  },
  {
    name: "Chicken Tikka Masala",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop",
    rating: "4.7 (389 reviews)",
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    difficulty: "Intermediate",
    cuisine: "Asian",
    description: "Rich and creamy Indian curry with tender chicken pieces",
    showExtendedTimeWarning: true,
    warningText:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish",
    ],
    instructions: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, saut\u00e9 onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
    ],
    nutrition: [
      {
        name: "Calories",
        value: "450 kcal",
        icon: "fa-fire",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Protein",
        value: "38g",
        icon: "fa-dumbbell",
        color: "text-primary",
        bg: "bg-primary-subtle",
      },
      {
        name: "Carbs",
        value: "24g",
        icon: "fa-wheat-awn",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Fat",
        value: "22g",
        icon: "fa-droplet",
        color: "text-danger",
        bg: "bg-danger-subtle",
      },
    ],
    tips: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice level by varying the tikka paste amount",
      "Serve with naan bread and basmati rice",
    ],
  },
  {
    name: "Margherita Pizza",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop",
    rating: "4.9 (512 reviews)",
    prepTime: 90,
    cookTime: 12,
    servings: 2,
    difficulty: "Intermediate",
    cuisine: "Italian",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    showExtendedTimeWarning: true,
    warningText:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping",
    ],
    instructions: [
      "Let pizza dough come to room temperature and rest for 1 hour.",
      "Preheat oven to maximum temperature (usually 250\u00b0C/480\u00b0F).",
      "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
      "Roll out dough on a floured surface to desired thickness.",
      "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
      "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan.",
    ],
    nutrition: [
      {
        name: "Calories",
        value: "580 kcal",
        icon: "fa-fire",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Protein",
        value: "24g",
        icon: "fa-dumbbell",
        color: "text-primary",
        bg: "bg-primary-subtle",
      },
      {
        name: "Carbs",
        value: "68g",
        icon: "fa-wheat-awn",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Fat",
        value: "22g",
        icon: "fa-droplet",
        color: "text-danger",
        bg: "bg-danger-subtle",
      },
    ],
    tips: [
      "Use a pizza stone for crispier crust",
      "Don't overload with toppings - less is more",
      "Add basil after baking to keep it fresh",
      "Let dough rest properly for best texture",
    ],
  },
  {
    name: "Beef Tacos",
    image:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=800&auto=format&fit=crop",
    rating: "4.6 (278 reviews)",
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    description: "Flavorful Mexican tacos with seasoned ground beef",
    showExtendedTimeWarning: false,
    warningText:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Salsa",
    ],
    instructions: [
      "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
      "Add diced onion and cook until softened, about 5 minutes.",
      "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
      "Warm taco shells according to package directions.",
      "Fill each shell with seasoned beef.",
      "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately.",
    ],
    nutrition: [
      {
        name: "Calories",
        value: "420 kcal",
        icon: "fa-fire",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Protein",
        value: "26g",
        icon: "fa-dumbbell",
        color: "text-primary",
        bg: "bg-primary-subtle",
      },
      {
        name: "Carbs",
        value: "32g",
        icon: "fa-wheat-awn",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Fat",
        value: "20g",
        icon: "fa-droplet",
        color: "text-danger",
        bg: "bg-danger-subtle",
      },
    ],
    tips: [
      "Drain excess fat from beef for healthier tacos",
      "Warm shells in oven for better texture",
      "Prepare all toppings before cooking beef",
      "Use ground turkey for a lighter option",
    ],
  },
  {
    name: "Caesar Salad",
    image:
      "https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=800&auto=format&fit=crop",
    rating: "4.4 (198 reviews)",
    prepTime: 15,
    cookTime: 0,
    servings: 2,
    difficulty: "Easy",
    cuisine: "Mediterranean",
    description: "Classic salad with crispy romaine and creamy dressing",
    showExtendedTimeWarning: false,
    warningText:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "1 large romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup parmesan cheese, shaved",
      "1 cup croutons",
      "2 anchovy fillets (optional)",
      "Lemon wedges",
      "Black pepper",
    ],
    instructions: [
      "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
      "Place lettuce in a large salad bowl.",
      "Add Caesar dressing and toss until evenly coated.",
      "Add croutons and half the parmesan cheese. Toss gently.",
      "Top with remaining parmesan shavings and anchovies if using.",
      "Serve immediately with lemon wedges and fresh black pepper.",
    ],
    nutrition: [
      {
        name: "Calories",
        value: "320 kcal",
        icon: "fa-fire",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Protein",
        value: "12g",
        icon: "fa-dumbbell",
        color: "text-primary",
        bg: "bg-primary-subtle",
      },
      {
        name: "Carbs",
        value: "18g",
        icon: "fa-wheat-awn",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Fat",
        value: "22g",
        icon: "fa-droplet",
        color: "text-danger",
        bg: "bg-danger-subtle",
      },
    ],
    tips: [
      "Use cold, crisp lettuce for best texture",
      "Make homemade croutons for better flavor",
      "Add grilled chicken for a complete meal",
      "Don't dress salad until ready to serve",
    ],
  },
  {
    name: "Pad Thai",
    image:
      "https://images.unsplash.com/photo-1559314809-0d155014e29e?q=80&w=800&auto=format&fit=crop",
    rating: "4.8 (445 reviews)",
    prepTime: 20,
    cookTime: 15,
    servings: 2,
    difficulty: "Intermediate",
    cuisine: "Asian",
    description: "Popular Thai stir-fried noodles with shrimp and peanuts",
    showExtendedTimeWarning: false,
    warningText:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "200g rice noodles",
      "200g shrimp, peeled",
      "2 eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Bean sprouts",
      "Crushed peanuts",
      "Lime wedges and cilantro",
    ],
    instructions: [
      "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
      "Serve topped with crushed peanuts, lime wedges, and cilantro.",
    ],
    nutrition: [
      {
        name: "Calories",
        value: "540 kcal",
        icon: "fa-fire",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Protein",
        value: "32g",
        icon: "fa-dumbbell",
        color: "text-primary",
        bg: "bg-primary-subtle",
      },
      {
        name: "Carbs",
        value: "62g",
        icon: "fa-wheat-awn",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Fat",
        value: "16g",
        icon: "fa-droplet",
        color: "text-danger",
        bg: "bg-danger-subtle",
      },
    ],
    tips: [
      "Don't oversoak noodles or they'll be mushy",
      "Cook on high heat for authentic wok flavor",
      "Balance sweet, sour, and salty flavors",
      "Prepare all ingredients before starting to cook",
    ],
  },
  {
    name: "French Onion Soup",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop",
    rating: "4.7 (267 reviews)",
    prepTime: 15,
    cookTime: 60,
    servings: 4,
    difficulty: "Intermediate",
    cuisine: "Mediterranean",
    description: "Rich beef broth with caramelized onions and melted cheese",
    showExtendedTimeWarning: true,
    warningText:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruy\u00e8re cheese, grated",
    ],
    instructions: [
      "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
      "Add white wine and deglaze the pot, scraping up brown bits.",
      "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
      "Meanwhile, toast baguette slices until golden.",
      "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
      "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot.",
    ],
    nutrition: [
      {
        name: "Calories",
        value: "380 kcal",
        icon: "fa-fire",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Protein",
        value: "18g",
        icon: "fa-dumbbell",
        color: "text-primary",
        bg: "bg-primary-subtle",
      },
      {
        name: "Carbs",
        value: "36g",
        icon: "fa-wheat-awn",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Fat",
        value: "18g",
        icon: "fa-droplet",
        color: "text-danger",
        bg: "bg-danger-subtle",
      },
    ],
    tips: [
      "Patience is key - don't rush the onion caramelization",
      "Use good quality beef broth for best flavor",
      "Gruy\u00e8re can be substituted with Swiss cheese",
      "Watch carefully when broiling to avoid burning",
    ],
  },
  {
    name: "Chicken Stir-Fry",
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=800&auto=format&fit=crop",
    rating: "4.5 (324 reviews)",
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Asian",
    description: "Quick and healthy stir-fry with colorful vegetables",
    showExtendedTimeWarning: false,
    warningText:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated",
    ],
    instructions: [
      "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
      "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
      "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
      "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
      "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
      "Serve immediately over steamed rice or noodles.",
    ],
    nutrition: [
      {
        name: "Calories",
        value: "320 kcal",
        icon: "fa-fire",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Protein",
        value: "34g",
        icon: "fa-dumbbell",
        color: "text-primary",
        bg: "bg-primary-subtle",
      },
      {
        name: "Carbs",
        value: "18g",
        icon: "fa-wheat-awn",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Fat",
        value: "12g",
        icon: "fa-droplet",
        color: "text-danger",
        bg: "bg-danger-subtle",
      },
    ],
    tips: [
      "Cut all ingredients before starting to cook",
      "Keep heat high for authentic stir-fry texture",
      "Don't overcrowd the wok or vegetables will steam",
      "Add cashews or peanuts for extra crunch",
    ],
  },
  {
    name: "Lasagna Bolognese",
    image:
      "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?q=80&w=800&auto=format&fit=crop",
    rating: "4.9 (478 reviews)",
    prepTime: 30,
    cookTime: 90,
    servings: 4,
    difficulty: "Intermediate",
    cuisine: "Italian",
    description: "Layered Italian pasta with rich meat sauce and b\u00e9chamel",
    showExtendedTimeWarning: true,
    warningText:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml b\u00e9chamel sauce",
      "200g mozzarella, grated",
      "100g parmesan cheese",
      "Fresh basil",
    ],
    instructions: [
      "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
      "Cook lasagna sheets according to package directions. Drain and set aside.",
      "Preheat oven to 180\u00b0C (350\u00b0F).",
      "In a baking dish, layer: meat sauce, lasagna sheets, b\u00e9chamel sauce. Repeat 3-4 times.",
      "Top final layer with b\u00e9chamel, mozzarella, and parmesan cheese.",
      "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving.",
    ],
    nutrition: [
      {
        name: "Calories",
        value: "680 kcal",
        icon: "fa-fire",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Protein",
        value: "42g",
        icon: "fa-dumbbell",
        color: "text-primary",
        bg: "bg-primary-subtle",
      },
      {
        name: "Carbs",
        value: "58g",
        icon: "fa-wheat-awn",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Fat",
        value: "28g",
        icon: "fa-droplet",
        color: "text-danger",
        bg: "bg-danger-subtle",
      },
    ],
    tips: [
      "Make bolognese sauce a day ahead for better flavor",
      "Don't skip the resting time after baking",
      "Use fresh pasta sheets for best texture",
      "Freeze leftovers in individual portions",
    ],
  },
  {
    name: "Shrimp Scampi",
    image:
      "https://images.unsplash.com/photo-1633504581786-316c8002b1b9?q=80&w=800&auto=format&fit=crop",
    rating: "4.8 (356 reviews)",
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    difficulty: "Easy",
    cuisine: "Seafood",
    description: "Garlicky shrimp in white wine butter sauce",
    showExtendedTimeWarning: false,
    warningText:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "400g large shrimp, peeled",
      "300g linguine pasta",
      "6 cloves garlic, minced",
      "1/2 cup white wine",
      "4 tablespoons butter",
      "2 tablespoons olive oil",
      "Fresh parsley, chopped",
      "Lemon juice and zest",
      "Red pepper flakes",
    ],
    instructions: [
      "Cook linguine according to package directions. Reserve 1 cup pasta water.",
      "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
      "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
      "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
      "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
      "Garnish with parsley, lemon zest, and serve immediately.",
    ],
    nutrition: [
      {
        name: "Calories",
        value: "520 kcal",
        icon: "fa-fire",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Protein",
        value: "36g",
        icon: "fa-dumbbell",
        color: "text-primary",
        bg: "bg-primary-subtle",
      },
      {
        name: "Carbs",
        value: "54g",
        icon: "fa-wheat-awn",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Fat",
        value: "18g",
        icon: "fa-droplet",
        color: "text-danger",
        bg: "bg-danger-subtle",
      },
    ],
    tips: [
      "Don't overcook shrimp - they cook very quickly",
      "Use good quality white wine for best flavor",
      "Toss pasta in sauce for maximum flavor absorption",
      "Add extra lemon for bright, fresh taste",
    ],
  },
  {
    name: "Vegetable Curry",
    image:
      "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop",
    rating: "4.6 (289 reviews)",
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Asian",
    description: "Hearty vegetarian curry with coconut milk",
    showExtendedTimeWarning: true,
    warningText:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach",
    ],
    instructions: [
      "Heat oil in a large pot. Saut\u00e9 onion until soft, add garlic and curry powder, cook for 1 minute.",
      "Add potatoes and carrots, cook for 5 minutes.",
      "Pour in coconut milk and 1 cup water. Bring to simmer.",
      "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
      "Stir in fresh spinach and cook until wilted.",
      "Serve hot over basmati rice or with naan bread.",
    ],
    nutrition: [
      {
        name: "Calories",
        value: "380 kcal",
        icon: "fa-fire",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Protein",
        value: "14g",
        icon: "fa-dumbbell",
        color: "text-primary",
        bg: "bg-primary-subtle",
      },
      {
        name: "Carbs",
        value: "48g",
        icon: "fa-wheat-awn",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Fat",
        value: "16g",
        icon: "fa-droplet",
        color: "text-danger",
        bg: "bg-danger-subtle",
      },
    ],
    tips: [
      "Add vegetables in order of cooking time needed",
      "Adjust curry powder amount to taste",
      "Use full-fat coconut milk for creamier curry",
      "Add protein like tofu or paneer if desired",
    ],
  },
  {
    name: "BBQ Pulled Pork",
    image:
      "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?q=80&w=800&auto=format&fit=crop",
    rating: "4.7 (412 reviews)",
    prepTime: 15,
    cookTime: 240,
    servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    description: "Slow-cooked tender pork in smoky barbecue sauce",
    showExtendedTimeWarning: true,
    warningText:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "1kg pork shoulder",
      "1 cup BBQ sauce",
      "1/2 cup apple cider vinegar",
      "2 tablespoons brown sugar",
      "1 tablespoon paprika",
      "1 tablespoon garlic powder",
      "Burger buns",
      "Coleslaw for serving",
    ],
    instructions: [
      "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
      "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
      "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
      "Remove pork and shred with two forks. Discard excess fat.",
      "Return shredded pork to slow cooker, mix with BBQ sauce.",
      "Serve on toasted buns with coleslaw on top.",
    ],
    nutrition: [
      {
        name: "Calories",
        value: "620 kcal",
        icon: "fa-fire",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Protein",
        value: "48g",
        icon: "fa-dumbbell",
        color: "text-primary",
        bg: "bg-primary-subtle",
      },
      {
        name: "Carbs",
        value: "52g",
        icon: "fa-wheat-awn",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Fat",
        value: "22g",
        icon: "fa-droplet",
        color: "text-danger",
        bg: "bg-danger-subtle",
      },
    ],
    tips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Leftovers freeze well for up to 3 months",
    ],
  },
  {
    name: "Greek Moussaka",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800&auto=format&fit=crop",
    rating: "4.8 (234 reviews)",
    prepTime: 30,
    cookTime: 60,
    servings: 4,
    difficulty: "Intermediate",
    cuisine: "Mediterranean",
    description: "Traditional layered eggplant casserole with lamb",
    showExtendedTimeWarning: true,
    warningText:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "500ml b\u00e9chamel sauce",
      "100g parmesan cheese",
      "Cinnamon and oregano",
      "Olive oil",
    ],
    instructions: [
      "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
      "Brush eggplant slices with olive oil, grill or bake until softened.",
      "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
      "Preheat oven to 180\u00b0C (350\u00b0F).",
      "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with b\u00e9chamel and parmesan.",
      "Bake for 45 minutes until golden. Let rest 15 minutes before serving.",
    ],
    nutrition: [
      {
        name: "Calories",
        value: "580 kcal",
        icon: "fa-fire",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Protein",
        value: "36g",
        icon: "fa-dumbbell",
        color: "text-primary",
        bg: "bg-primary-subtle",
      },
      {
        name: "Carbs",
        value: "32g",
        icon: "fa-wheat-awn",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Fat",
        value: "32g",
        icon: "fa-droplet",
        color: "text-danger",
        bg: "bg-danger-subtle",
      },
    ],
    tips: [
      "Salt eggplant to remove bitterness",
      "Don't skip the resting time - it helps set the layers",
      "Use ground beef if lamb is unavailable",
      "Make ahead and reheat for easier serving",
    ],
  },
  {
    name: "Teriyaki Chicken Bowl",
    image:
      "https://images.unsplash.com/photo-1546069901-eacef0df6022?q=80&w=800&auto=format&fit=crop",
    rating: "4.7 (367 reviews)",
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    difficulty: "Easy",
    cuisine: "Asian",
    description: "Sweet and savory chicken over rice with vegetables",
    showExtendedTimeWarning: false,
    warningText:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "400g chicken thighs, sliced",
      "1/2 cup teriyaki sauce",
      "2 cups cooked rice",
      "1 broccoli head, florets",
      "1 carrot, julienned",
      "Sesame seeds",
      "Green onions, sliced",
      "1 tablespoon sesame oil",
    ],
    instructions: [
      "Heat sesame oil in a pan. Cook chicken until browned on all sides.",
      "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
      "Meanwhile, steam broccoli and carrots until tender-crisp.",
      "Divide rice between bowls.",
      "Top with teriyaki chicken and steamed vegetables.",
      "Garnish with sesame seeds and green onions. Serve hot.",
    ],
    nutrition: [
      {
        name: "Calories",
        value: "540 kcal",
        icon: "fa-fire",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Protein",
        value: "42g",
        icon: "fa-dumbbell",
        color: "text-primary",
        bg: "bg-primary-subtle",
      },
      {
        name: "Carbs",
        value: "58g",
        icon: "fa-wheat-awn",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Fat",
        value: "14g",
        icon: "fa-droplet",
        color: "text-danger",
        bg: "bg-danger-subtle",
      },
    ],
    tips: [
      "Use chicken thighs for juicier meat",
      "Make homemade teriyaki sauce for better flavor control",
      "Add edamame for extra protein",
      "Meal prep by cooking rice and chicken ahead",
    ],
  },
  {
    name: "Caprese Sandwich",
    image:
      "https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=800&auto=format&fit=crop",
    rating: "4.5 (189 reviews)",
    prepTime: 10,
    cookTime: 5,
    servings: 2,
    difficulty: "Easy",
    cuisine: "Italian",
    description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    showExtendedTimeWarning: false,
    warningText:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper",
    ],
    instructions: [
      "Slice ciabatta bread in half horizontally.",
      "Toast bread lightly until just crispy.",
      "Spread pesto on both sides of bread.",
      "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
      "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
      "Close sandwich, cut in half, and serve immediately.",
    ],
    nutrition: [
      {
        name: "Calories",
        value: "480 kcal",
        icon: "fa-fire",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Protein",
        value: "22g",
        icon: "fa-dumbbell",
        color: "text-primary",
        bg: "bg-primary-subtle",
      },
      {
        name: "Carbs",
        value: "48g",
        icon: "fa-wheat-awn",
        color: "text-warning",
        bg: "bg-warning-subtle",
      },
      {
        name: "Fat",
        value: "22g",
        icon: "fa-droplet",
        color: "text-danger",
        bg: "bg-danger-subtle",
      },
    ],
    tips: [
      "Use ripe, in-season tomatoes for best flavor",
      "Buffalo mozzarella is traditional but harder to slice",
      "Toast bread lightly - not too crispy",
      "Add prosciutto or salami for a heartier sandwich",
    ],
  },
];

let currentIndex = 0;

loadRecipe(currentIndex);

function loadRecipe(index) {
  const recipe = recipes[index];

  document.getElementById("recipe-name").innerHTML = recipe.name;
  document.getElementById("recipe-description").innerHTML = recipe.description;
  document.getElementById("recipe-image").src = recipe.image;
  document.getElementById("rating-average").innerHTML =
    recipe.rating.split(" ")[0];
  document.getElementById("rating-quantity").innerHTML =
    recipe.rating.substring(recipe.rating.indexOf("("));
  document.getElementById("prep-time-display").innerHTML =
    recipe.prepTime + " min";
  document.getElementById("cook-time-display").innerHTML =
    recipe.cookTime + " min";
  document.getElementById("servings-display").innerHTML =
    recipe.servings + " people";
  document.getElementById("difficulty-badge").innerHTML = recipe.difficulty;
  document.getElementById("category-badge").innerHTML = recipe.cuisine;

  let totalTime = recipe.prepTime + recipe.cookTime;
  let warningBanner = document.getElementById("time-warning");
  if (totalTime > 45) {
    warningBanner.classList.remove("d-none");
  } else {
    warningBanner.classList.add("d-none");
  }

  document.getElementById("ingredients-list").innerHTML = "";
  document.getElementById("instructions-list").innerHTML = "";
  document.getElementById("nutrition-list").innerHTML = "";
  document.getElementById("tips-list").innerHTML = "";

  for (let i = 0; i < recipe.ingredients.length; i++) {
    let li = document.createElement("li");
    li.className = "d-flex align-items-start";
    li.innerHTML =
      "<div class='bg-main-color text-white rounded-circle d-flex align-items-center justify-content-center me-3 flex-shrink-0' style='width: 24px; height: 24px; font-size: 12px; font-weight: bold;'>" +
      (i + 1) +
      "</div>" +
      "<span class='text-dark'>" +
      recipe.ingredients[i] +
      "</span>";
    document.getElementById("ingredients-list").appendChild(li);
  }

  for (let i = 0; i < recipe.instructions.length; i++) {
    let div = document.createElement("div");
    div.className = "d-flex align-items-start";
    div.innerHTML =
      "<div class='bg-main-color text-white rounded-3 d-flex align-items-center justify-content-center me-3 flex-shrink-0' style='width: 40px; height: 40px; font-size: 18px; font-weight: bold;'>" +
      (i + 1) +
      "</div>" +
      "<div class='pt-2'><p class='text-dark mb-0'>" +
      recipe.instructions[i] +
      "</p></div>";
    document.getElementById("instructions-list").appendChild(div);
  }

  for (let i = 0; i < recipe.nutrition.length; i++) {
    let item = recipe.nutrition[i];
    let col = document.createElement("div");
    col.className = "col-md-6";
    col.innerHTML =
      "<div class='d-flex align-items-center justify-content-between p-3 bg-light rounded-3 h-100'>" +
      "<div class='d-flex align-items-center'>" +
      "<div class='rounded-3 d-flex align-items-center justify-content-center me-3 " +
      item.bg +
      "' style='width: 40px; height: 40px;'>" +
      "<i class='fa-solid " +
      item.icon +
      " " +
      item.color +
      "'></i></div>" +
      "<span class='text-muted fw-semibold'>" +
      item.name +
      "</span></div>" +
      "<span class='fs-5 fw-bold text-dark'>" +
      item.value +
      "</span></div>";
    document.getElementById("nutrition-list").appendChild(col);
  }

  for (let i = 0; i < recipe.tips.length; i++) {
    let div = document.createElement("div");
    div.className =
      "d-flex align-items-start p-3 bg-warning-subtle rounded-3 border-start border-4 border-warning";
    div.innerHTML =
      "<i class='fa-solid fa-check-circle text-warning fs-5 me-3 mt-1'></i>" +
      "<p class='text-dark mb-0'>" +
      recipe.tips[i] +
      "</p>";
    document.getElementById("tips-list").appendChild(div);
  }
}

let tabButtons = document.querySelectorAll(".recipe-tabs .nav-link");
let tabPanes = document.querySelectorAll("#recipeTabsContent .tab-pane");

for (let i = 0; i < tabButtons.length; i++) {
  tabButtons[i].addEventListener("click", function () {
    // Remove active class from all buttons and panes
    for (let j = 0; j < tabButtons.length; j++) {
      tabButtons[j].classList.remove("active");
      tabPanes[j].classList.remove("show", "active");
    }

    this.classList.add("active");

    let targetTabId = this.getAttribute("data-tab");
    document.getElementById(targetTabId).classList.add("show", "active");
  });
}

document.getElementById("try-another-btn").addEventListener("click", function () {
    let newIndex;

    do {
      newIndex = Math.floor(Math.random() * recipes.length);
    } while (newIndex === currentIndex);

    currentIndex = newIndex;
    let newRecipe = recipes[currentIndex];

    // LocalStorage check and save
    let historyStr = localStorage.getItem("recipeHistory");
    let historyArray = [];

    if (historyStr !== null) {
      historyArray = JSON.parse(historyStr);
    }

    while (historyArray.length > 5) {
      historyArray.shift();
    }

    loadRecipe(currentIndex);
  });
