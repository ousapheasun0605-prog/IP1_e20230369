<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRecipeStore } from '../stores/recipeStore'

const recipeStore = useRecipeStore()

const { recipes, isLoading, error } = storeToRefs(recipeStore)

onMounted(() => {
  recipeStore.fetchRecipes()
})
</script>

<template>
  <main>
    <h1>Explore Recipes</h1>
    <p>Discover something delicious today!</p>

    <p v-if="isLoading">
      Loading recipes...
    </p>

    <p
      v-else-if="error"
      role="alert"
    >
      {{ error }}
    </p>

    <p v-else-if="recipes.length === 0">
      No recipes available yet. Be the first to share one!
    </p>

    <section v-else>
      <article
        v-for="recipe in recipes"
        :key="recipe.id"
      >
        <img
          :src="recipe.imageUrl"
          :alt="recipe.title"
          width="200"
        >

        <h2>{{ recipe.title }}</h2>
        <p>{{ recipe.description }}</p>
        <p>Category: {{ recipe.category }}</p>
        <p>Difficulty: {{ recipe.difficulty }}</p>

        <RouterLink :to="`/recipes/${recipe.id}`">
          View Recipe
        </RouterLink>
      </article>
    </section>
  </main>
</template>