<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useRecipeStore } from '../stores/recipeStore'

const router = useRouter()
const recipeStore = useRecipeStore()

const form = reactive({
  title: '',
  description: '',
  category: '',
  prepTime: 0,
  cookTime: 0,
})

const errors = reactive({
  title: '',
  description: '',
  category: '',
  prepTime: '',
  cookTime: '',
})

const successMessage = ref('')

function validateForm(): boolean {
  errors.title = ''
  errors.description = ''
  errors.category = ''
  errors.prepTime = ''
  errors.cookTime = ''

  successMessage.value = ''

  if (!form.title.trim()) {
    errors.title = 'Recipe title is required.'
  }

  if (!form.description.trim()) {
    errors.description = 'Description is required.'
  }

  if (!form.category) {
    errors.category = 'Please select a category.'
  }

  if (!Number.isInteger(form.prepTime) || form.prepTime <= 0) {
    errors.prepTime = 'Preparation time must be greater than 0.'
  }

  if (!Number.isInteger(form.cookTime) || form.cookTime <= 0) {
    errors.cookTime = 'Cooking time must be greater than 0.'
  }

  return Object.values(errors).every((error) => error === '')
}

function handleSubmit() {
  if (!validateForm()) {
    return
  }

  const newRecipe = recipeStore.addRecipe({
    title: form.title.trim(),
    description: form.description.trim(),
    imageUrl: 'https://placehold.co/600x400?text=New+Recipe',
    category: form.category,
    difficulty: 'Easy',
    prepTime: form.prepTime,
    cookTime: form.cookTime,
    servings: 1,
    author: 'You',
    ingredients: [],
    steps: [],
    createdAt: new Date().toISOString().split('T')[0],
  })

  router.push(`/recipes/${newRecipe.id}`)
}
</script>

<template>
  <main>
    <h1>Create a Recipe</h1>

    <form
      novalidate
      @submit.prevent="handleSubmit"
    >
      <div>
        <label for="title">Recipe Title</label>
        <input
          id="title"
          v-model="form.title"
          type="text"
        >
        <p
          v-if="errors.title"
          role="alert"
        >
          {{ errors.title }}
        </p>
      </div>

      <div>
        <label for="description">Description</label>
        <textarea
          id="description"
          v-model="form.description"
        />
        <p
          v-if="errors.description"
          role="alert"
        >
          {{ errors.description }}
        </p>
      </div>

      <div>
        <label for="category">Category</label>
        <select
          id="category"
          v-model="form.category"
        >
          <option value="">
            Select a category
          </option>
          <option value="Breakfast">
            Breakfast
          </option>
          <option value="Main Course">
            Main Course
          </option>
          <option value="Dessert">
            Dessert
          </option>
          <option value="Snack">
            Snack
          </option>
        </select>
        <p
          v-if="errors.category"
          role="alert"
        >
          {{ errors.category }}
        </p>
      </div>

      <div>
        <label for="prepTime">Preparation Time (minutes)</label>
        <input
          id="prepTime"
          v-model.number="form.prepTime"
          type="number"
          min="1"
        >
        <p
          v-if="errors.prepTime"
          role="alert"
        >
          {{ errors.prepTime }}
        </p>
      </div>

      <div>
        <label for="cookTime">Cooking Time (minutes)</label>
        <input
          id="cookTime"
          v-model.number="form.cookTime"
          type="number"
          min="1"
        >
        <p
          v-if="errors.cookTime"
          role="alert"
        >
          {{ errors.cookTime }}
        </p>
      </div>

      <button type="submit">
        Submit Recipe
      </button>

      <p
        v-if="successMessage"
        role="status"
      >
        {{ successMessage }}
      </p>
    </form>
  </main>
</template>