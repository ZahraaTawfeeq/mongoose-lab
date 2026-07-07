const Recipe = require('./models/Recipe')
console.log('Exported Successfuly')

// Create New Recipe
async function createRecipe(newRecipe) {
    try {
        const createdRecipe = Recipe.create(
            newRecipe
        )
    } catch (err) {
        console.log('Failed to create recipe: ', err)
    }
}

// View All Recipes
async function getAllRecipes() {
    try {
        const viewedRecipes = await Recipe.find({})

        for (let oneRecipe of viewedRecipes) {
            console.log(`${oneRecipe.name} is an ${oneRecipe.difficulty} difficulty recipe and takes ${oneRecipe.prepTime} minutes to prepare`)
        }
    } catch (err) {
        console.log('Failed to view recipes: ', err)
    }
}

// get recipe by id
async function getRecipeById(id) {
    try {
        const recipeById = await Recipe.findById(id)
        console.log(recipeById)
    } catch (err) {
        console.log('No recipe with this ID exists: ', err)
    }
}

// update Recipe
async function updateRecipe(recipeId, newRecipeData) {
    try {
        const updatedRecipe = await Recipe.findByIdAndUpdate(recipeId, newRecipeData, { new: true })
        console.log(updatedRecipe)
    } catch (err) {
        console.log('Cannot update recipe: ', err)
    }
}

// delete recipe
async function deleteRecipe(recipeId) {
    try {
        const deletedRecipe = await Recipe.findByIdAndDelete(recipeId)
    } catch (err) {
        console.log('Cannot delete recipe: ', err)
    }
}

module.exports = {
    createRecipe,
    getAllRecipes,
    getRecipeById,
    updateRecipe,
    deleteRecipe,
}

