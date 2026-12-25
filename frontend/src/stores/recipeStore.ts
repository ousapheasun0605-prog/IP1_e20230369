import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Recipe } from '../types/recipe'
import { recipeService } from '../services/recipeService'
import mockRecipesData from '../services/mockRecipes.json'

const mockRecipes = mockRecipesData as Recipe[]

export const useRecipeStore = defineStore('recipe', () => {
  const recipes = ref<Recipe[]>([])
  const selectedRecipe = ref<Recipe | null>(null)

  const isLoading = ref(false)
  const error = ref<string | null>(null)

  async function fetchRecipes() {
    isLoading.value = true
    error.value = null

    try {
      const fetchedRecipes = await recipeService.getAllRecipes()

      const newRecipes = recipes.value.filter(
        (recipe) => !fetchedRecipes.some((item) => item.id === recipe.id),
      )

      recipes.value = [...fetchedRecipes, ...newRecipes]
    } catch {
      error.value = 'Failed to load recipes. Please try again.'
    } finally {
      isLoading.value = false
    }
  }

  async function fetchRecipeById(id: number) {
    isLoading.value = true
    error.value = null
    selectedRecipe.value = null

    try {
      const existingRecipe = recipes.value.find(
        (recipe) => recipe.id === id,
      )

      if (existingRecipe) {
        selectedRecipe.value = existingRecipe
        return
      }

      const recipe = await recipeService.getRecipeById(id)

      if (!recipe) {
        error.value = 'Recipe not found.'
        return
      }

      selectedRecipe.value = recipe
    } catch {
      error.value = 'Failed to load recipe details.'
    } finally {
      isLoading.value = false
    }
  }

  function addRecipe(recipe: Omit<Recipe, 'id'>) {
    if (recipes.value.length === 0) {
      recipes.value = [...mockRecipes]
    }

    const newRecipe: Recipe = {
      ...recipe,
      id: Math.max(0, ...recipes.value.map((item) => item.id)) + 1,
    }

    recipes.value.push(newRecipe)

    return newRecipe
  }

  return {
    recipes,
    selectedRecipe,
    isLoading,
    error,
    fetchRecipes,
    fetchRecipeById,
    addRecipe,
  }
})