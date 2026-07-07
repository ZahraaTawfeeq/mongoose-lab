// --------------------- Imports ---------------------//
const Recipe = require('./models/Recipe')
const connection = require('./db')
const { createRecipe, getAllRecipes, getRecipeById, updateRecipe, deleteRecipe, } = require('./recipeUtils')

connection()

// --------------------- Constants ---------------------//

const umAli = {
    name: "Um Ali Sweet",
    instructions: "bake at 180C",
    prepTime: 120,
    difficulty: "Medium"
}
const carrotCake = {
    name: "Carrot Cake",
    instructions: "bake at 180C",
    prepTime: 120,
    difficulty: "Easy"
}
const chocolateCake = {
    name: "Chocolate Cake",
    instructions: "bake at 170C",
    prepTime: 130,
    difficulty: "Easy"
}
const vanillaCake = {
    name: "Vanilla Cake",
    instructions: "bake at 170C",
    prepTime: 90,
    difficulty: "Easy"
}
const vanillaId = '6a4cee08945a063baa792c11'
const carrotId = '6a4ceefff4e9731e5eea6449'
const newData = { name: 'Banana Bread' }
const chocoId = '6a4ceed881044ecb6adee756'


// --------------------- Functions ---------------------//

// Create recipes

// createRecipe(umAli)
// createRecipe(carrotCake)
// createRecipe(vanillaCake)
// createRecipe(chocolateCake)


// View all recipes
getAllRecipes()


// View recipe by id
getRecipeById(vanillaId)
// OR getRecipeById('6a4cee08945a063baa792c11')


// Update Recipe
updateRecipe(carrotId, newData)


// Delete Recipe
// deleteRecipe(chocoId)
