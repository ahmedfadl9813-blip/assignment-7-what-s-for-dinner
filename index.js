
var recipes = [
    {
        name: "Chicken Tikka Masala",
        description: "Rich and creamy Indian curry with tender chicken pieces.",
        difficulty: "Intermediate",
        category: "Asian",
        rating: 4.7,
        reviews: 389,
        prepTime: 20,
        cookTime: 30,
        servings: 4,
        image: "photo1.png",

        ingredients: [
            "500g chicken breast",
            "1 cup yogurt",
            "2 tablespoons olive oil",
            "1 onion, chopped",
            "3 garlic cloves",
            "1 cup tomato sauce",
            "1 cup cooking cream",
            "2 teaspoons curry powder",
            "1 teaspoon paprika",
            "Salt and black pepper"
        ],

        instructions: [
            "Cut the chicken into medium-sized pieces.",
            "Mix the chicken with yogurt, curry powder, paprika, salt, and pepper.",
            "Leave the chicken to marinate for 20 minutes.",
            "Heat olive oil in a large pan.",
            "Add the chopped onion and garlic and cook until soft.",
            "Add the chicken and cook until golden.",
            "Pour in the tomato sauce and cooking cream.",
            "Stir everything together and simmer for 15 minutes.",
            "Serve hot with rice."
        ],

        nutrition: {
            Calories: "420 kcal",
            Protein: "38g",
            Carbohydrates: "18g",
            Fat: "22g",
            Fiber: "3g"
        },

        tips: [
            "Marinate the chicken for longer for better flavor.",
            "Use fresh garlic for a stronger taste.",
            "Adjust the curry powder according to your preference.",
            "Serve with basmati rice.",
            "Add fresh coriander before serving."
        ]
    },

    {
        name: "Quinoa Power Bowl",
        description: "A healthy and colorful bowl packed with fresh vegetables and protein.",
        difficulty: "Easy",
        category: "Healthy",
        rating: 4.9,
        reviews: 256,
        prepTime: 15,
        cookTime: 20,
        servings: 2,
        image: "photo2.jpg",

        ingredients: [
            "1 cup quinoa",
            "2 cups water",
            "1 avocado",
            "1 cucumber",
            "1 cup cherry tomatoes",
            "1 cup spinach",
            "Half a lemon",
            "2 tablespoons olive oil",
            "Salt and black pepper"
        ],

        instructions: [
            "Rinse the quinoa under cold water.",
            "Add quinoa and water to a pot.",
            "Bring to a boil, then reduce the heat.",
            "Cover and cook for 15 minutes.",
            "Cut the avocado, cucumber, and tomatoes.",
            "Place the spinach in a large bowl.",
            "Add the cooked quinoa and vegetables.",
            "Mix olive oil with lemon juice, salt, and pepper.",
            "Pour the dressing over the bowl and serve."
        ],

        nutrition: {
            Calories: "350 kcal",
            Protein: "12g",
            Carbohydrates: "45g",
            Fat: "15g",
            Fiber: "9g"
        },

        tips: [
            "Rinse quinoa well before cooking.",
            "Use fresh vegetables for the best taste.",
            "Add grilled chicken for extra protein.",
            "Prepare the dressing separately.",
            "Serve immediately for maximum freshness."
        ]
    },

    {
        name: "Creamy Garlic Pasta",
        description: "Delicious pasta with a smooth garlic cream sauce and parmesan cheese.",
        difficulty: "Easy",
        category: "Italian",
        rating: 4.8,
        reviews: 412,
        prepTime: 10,
        cookTime: 20,
        servings: 3,
        image: "photo3.jpg",

        ingredients: [
            "300g pasta",
            "2 tablespoons butter",
            "4 garlic cloves",
            "1 cup cooking cream",
            "Half a cup parmesan cheese",
            "1 tablespoon olive oil",
            "Salt and black pepper",
            "Fresh parsley"
        ],

        instructions: [
            "Bring a large pot of salted water to a boil.",
            "Add the pasta and cook according to the package instructions.",
            "Melt butter and olive oil in a large pan.",
            "Add the chopped garlic and cook for one minute.",
            "Pour in the cooking cream and stir gently.",
            "Add parmesan cheese and mix until the sauce becomes creamy.",
            "Season with salt and black pepper.",
            "Drain the pasta and add it to the sauce.",
            "Mix everything together and garnish with parsley."
        ],

        nutrition: {
            Calories: "510 kcal",
            Protein: "18g",
            Carbohydrates: "62g",
            Fat: "23g",
            Fiber: "4g"
        },

        tips: [
            "Do not burn the garlic.",
            "Save some pasta water to adjust the sauce.",
            "Use freshly grated parmesan cheese.",
            "Add mushrooms for extra flavor.",
            "Serve while the pasta is hot."
        ]
    },

    {
        name: "Classic Beef Burger",
        description: "A juicy homemade beef burger with fresh vegetables and melted cheese.",
        difficulty: "Easy",
        category: "American",
        rating: 4.8,
        reviews: 210,
        prepTime: 15,
        cookTime: 15,
        servings: 2,
        image: "photo4.jpg",

        ingredients: [
            "300g ground beef",
            "2 burger buns",
            "2 slices cheddar cheese",
            "1 tomato",
            "Lettuce leaves",
            "1 small onion",
            "2 tablespoons mayonnaise",
            "1 tablespoon ketchup",
            "Salt and black pepper"
        ],

        instructions: [
            "Divide the ground beef into two equal portions.",
            "Shape each portion into a burger patty.",
            "Season both sides with salt and black pepper.",
            "Heat a pan over medium heat.",
            "Cook the patties until fully cooked.",
            "Place cheddar cheese on each patty.",
            "Mix mayonnaise and ketchup in a small bowl.",
            "Toast the burger buns lightly.",
            "Add lettuce, tomato, onion, sauce, and beef patties.",
            "Close the burgers and serve immediately."
        ],

        nutrition: {
            Calories: "650 kcal",
            Protein: "38g",
            Carbohydrates: "42g",
            Fat: "35g",
            Fiber: "3g"
        },

        tips: [
            "Use fresh ground beef for better flavor.",
            "Do not press the patties while cooking.",
            "Toast the buns before serving.",
            "Add pickles for extra flavor.",
            "Let the burger rest before serving."
        ]
    }
];


var currentRecipe = 0;
var currentTab = "ingredients";
var savedRecipes = [];
var recipeHistory = [];


function showIngredients(recipe) {
    var tabContent = document.getElementById("tabContent");

    var title = document.createElement("h3");
    title.textContent = "Ingredients";

    var list = document.createElement("ul");
    list.className = "ingredients-list";

    for (var i = 0; i < recipe.ingredients.length; i++) {
        var item = document.createElement("li");

        var number = document.createElement("span");
        number.className = "number-circle";
        number.textContent = i + 1;

        var text = document.createElement("span");
        text.textContent = recipe.ingredients[i];

        item.appendChild(number);
        item.appendChild(text);
        list.appendChild(item);
    }

    tabContent.appendChild(title);
    tabContent.appendChild(list);
}


function showInstructions(recipe) {
    var tabContent = document.getElementById("tabContent");

    var title = document.createElement("h3");
    title.textContent = "Instructions";

    var list = document.createElement("ul");
    list.className = "instructions-list";

    for (var i = 0; i < recipe.instructions.length; i++) {
        var item = document.createElement("li");

        var number = document.createElement("span");
        number.className = "number-circle";
        number.textContent = i + 1;

        var text = document.createElement("span");
        text.textContent = recipe.instructions[i];

        item.appendChild(number);
        item.appendChild(text);
        list.appendChild(item);
    }

    tabContent.appendChild(title);
    tabContent.appendChild(list);
}


function showNutrition(recipe) {
    var tabContent = document.getElementById("tabContent");

    var title = document.createElement("h3");
    title.textContent = "Nutrition Information";

    var list = document.createElement("ul");
    list.className = "nutrition-list";

    for (var key in recipe.nutrition) {
        var item = document.createElement("li");

        var name = document.createElement("span");
        name.textContent = key;

        var value = document.createElement("b");
        value.textContent = recipe.nutrition[key];

        item.appendChild(name);
        item.appendChild(value);
        list.appendChild(item);
    }

    tabContent.appendChild(title);
    tabContent.appendChild(list);
}


function showTips(recipe) {
    var tabContent = document.getElementById("tabContent");

    var title = document.createElement("h3");
    title.textContent = "Chef's Tips";

    var list = document.createElement("ul");
    list.className = "tips-list";

    for (var i = 0; i < recipe.tips.length; i++) {
        var item = document.createElement("li");

        var icon = document.createElement("i");
        icon.className = "fa-solid fa-circle-check";

        var text = document.createElement("span");
        text.textContent = recipe.tips[i];

        item.appendChild(icon);
        item.appendChild(text);
        list.appendChild(item);
    }

    tabContent.appendChild(title);
    tabContent.appendChild(list);
}


function showTab(tabName) {
    var tabContent = document.getElementById("tabContent");

    while (tabContent.firstChild) {
        tabContent.removeChild(tabContent.firstChild);
    }

    currentTab = tabName;

    var recipe = recipes[currentRecipe];

    if (tabName === "ingredients") {
        showIngredients(recipe);
    }
    else if (tabName === "instructions") {
        showInstructions(recipe);
    }
    else if (tabName === "nutrition") {
        showNutrition(recipe);
    }
    else if (tabName === "tips") {
        showTips(recipe);
    }

    var tabButtons = document.querySelectorAll(".tab-button");

    for (var i = 0; i < tabButtons.length; i++) {
        tabButtons[i].classList.remove("active");

        if (tabButtons[i].getAttribute("data-tab") === tabName) {
            tabButtons[i].classList.add("active");
        }
    }
}


function displayRecipe() {
    var recipe = recipes[currentRecipe];

    document.getElementById("recipeName").textContent = recipe.name;
    document.getElementById("description").textContent = recipe.description;
    document.getElementById("difficulty").textContent = recipe.difficulty;
    document.getElementById("category").textContent = recipe.category;
    document.getElementById("rating").textContent = recipe.rating;
    document.getElementById("reviews").textContent = "(" + recipe.reviews + " reviews)";
    document.getElementById("prepTime").textContent = recipe.prepTime + " min";
    document.getElementById("cookTime").textContent = recipe.cookTime + " min";
    document.getElementById("servings").textContent = recipe.servings + " people";

    var recipeImage = document.querySelector(".recipe-image-side img");

    recipeImage.src = recipe.image;
    recipeImage.alt = recipe.name;

    if (recipe.prepTime + recipe.cookTime > 45) {
        document.getElementById("timeAlert").style.display = "flex";
    }
    else {
        document.getElementById("timeAlert").style.display = "none";
    }

    recipeHistory.push(recipe.name);

    showTab(currentTab);
}

var tabButtons = document.querySelectorAll(".tab-button");

for (var i = 0; i < tabButtons.length; i++) {
    tabButtons[i].addEventListener("click", function () {
        showTab(this.getAttribute("data-tab"));
    });
}

document.getElementById("anotherRecipe").addEventListener("click", function () {
    currentRecipe++;

    if (currentRecipe === recipes.length) {
        currentRecipe = 0;
    }

    displayRecipe();
});

document.getElementById("bookmarkButton").addEventListener("click", function () {
    var recipe = recipes[currentRecipe];
    var index = savedRecipes.indexOf(recipe);

    if (index === -1) {
        savedRecipes.push(recipe);
        document.getElementById("pageMessage").textContent = "Recipe saved!";
    }
    else {
        savedRecipes.splice(index, 1);
        document.getElementById("pageMessage").textContent = "Recipe removed!";
    }
});

document.getElementById("savedButton").addEventListener("click", function () {
    var message = "Saved Recipes: ";

    for (var i = 0; i < savedRecipes.length; i++) {
        message += savedRecipes[i].name + " | ";
    }

    if (savedRecipes.length === 0) {
        message = "No saved recipes.";
    }

    document.getElementById("pageMessage").textContent = message;
});

document.getElementById("historyButton").addEventListener("click", function () {
    var message = "Recipe History: ";

    for (var i = 0; i < recipeHistory.length; i++) {
        message += recipeHistory[i] + " | ";
    }

    if (recipeHistory.length === 0) {
        message = "No recipe history.";
    }

    document.getElementById("pageMessage").textContent = message;
});

document.getElementById("settingsButton").addEventListener("click", function () {
    document.getElementById("pageMessage").textContent = "Settings are not available yet.";
});

document.getElementById("shareButton").addEventListener("click", function () {
    document.getElementById("pageMessage").textContent ="Try this recipe: " + recipes[currentRecipe].name;
});

displayRecipe();
