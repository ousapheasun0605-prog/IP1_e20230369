export interface Ingredient {
  id: number
  name: string
  quantity: string
}

export interface RecipeStep {
  id: number
  instruction: string
}

export interface Recipe {
  id: number
  title: string
  description: string
  imageUrl: string
  category: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  prepTime: number
  cookTime: number
  servings: number
  author: string
  ingredients: Ingredient[]
  steps: RecipeStep[]
  createdAt: string
}