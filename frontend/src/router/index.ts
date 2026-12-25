import { createRouter, createWebHistory } from 'vue-router'

import ExploreView from '../views/ExploreView.vue'
import RecipeDetailView from '../views/RecipeDetailView.vue'
import CreateRecipeView from '../views/CreateRecipeView.vue'
import ProfileView from '../views/ProfileView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'

const router = createRouter({
  history: createWebHistory(),

  routes: [
    {
      path: '/',
      redirect: '/recipes',
    },
    {
      path: '/recipes',
      name: 'Explore',
      component: ExploreView,
    },
    {
      path: '/recipes/create',
      name: 'CreateRecipe',
      component: CreateRecipeView,
    },
    {
      path: '/recipes/:id',
      name: 'RecipeDetail',
      component: RecipeDetailView,
    },
    {
      path: '/profile',
      name: 'Profile',
      component: ProfileView,
    },
    {
      path: '/login',
      name: 'Login',
      component: LoginView,
    },
    {
      path: '/register',
      name: 'Register',
      component: RegisterView,
    },
  ],
})

export default router