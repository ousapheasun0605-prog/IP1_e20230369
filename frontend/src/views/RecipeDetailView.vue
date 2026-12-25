<script setup lang="ts">
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useRecipeStore } from '../stores/recipeStore'

const route = useRoute()
const recipeStore = useRecipeStore()

const { selectedRecipe, isLoading, error } = storeToRefs(recipeStore)

watch(
  () => route.params.id,
  (id) => {
    const recipeId = Number(id)

    if (Number.isInteger(recipeId) && recipeId > 0) {
      recipeStore.fetchRecipeById(recipeId)
    }
  },
  { immediate: true },
)
</script>

<template>
  <main>
    <RouterLink to="/recipes">
      ← Back to Explore
    </RouterLink>

    <p v-if="isLoading">
      Loading recipe details...
    </p>

    <p
      v-else-if="error"
      role="alert"
    >
      {{ error }}
    </p>

    <section v-else-if="selectedRecipe">
      <h1>{{ selectedRecipe.title }}</h1>

      <img
        :src="selectedRecipe.imageUrl"
        :alt="selectedRecipe.title"
        width="400"
      >

      <p>{{ selectedRecipe.description }}</p>

      <p>Category: {{ selectedRecipe.category }}</p>
      <p>Difficulty: {{ selectedRecipe.difficulty }}</p>
      <p>Preparation time: {{ selectedRecipe.prepTime }} minutes</p>
      <p>Cooking time: {{ selectedRecipe.cookTime }} minutes</p>
      <p>Servings: {{ selectedRecipe.servings }}</p>
      <p>Author: {{ selectedRecipe.author }}</p>

      <h2>Ingredients</h2>
      <ul>
        <li
          v-for="ingredient in selectedRecipe.ingredients"
          :key="ingredient.id"
        >
          {{ ingredient.name }} — {{ ingredient.quantity }}
        </li>
      </ul>

      <h2>Cooking Instructions</h2>
      <ol>
        <li
          v-for="step in selectedRecipe.steps"
          :key="step.id"
        >
          {{ step.instruction }}
        </li>
      </ol>
    </section>
  </main>
</template>