import mockRecipesData from './mockRecipes.json'
import type { Recipe } from '../types/recipe'

const mockRecipes = mockRecipesData as Recipe[]

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms))

export const recipeService = {
  async getAllRecipes(): Promise<Recipe[]> {
    await delay(500)
    return mockRecipes
  },

  async getRecipeById(id: number): Promise<Recipe | undefined> {
    await delay(300)
    return mockRecipes.find((recipe) => recipe.id === id)
  },
}