## State Management

### Pinia Store State

The Recipe Store manages shared application state, including:

- `recipes`: Stores the collection of recipes retrieved from the service.
- `selectedRecipe`: Stores the currently selected recipe.
- `isLoading`: Indicates whether recipe data is being loaded.
- `error`: Stores error messages when recipe retrieval fails.

These states belong in Pinia because they are shared across different pages and components.

### Component-Level State

The Create Recipe component manages:

- `form`: Contains the values entered into the recipe form.
- `errors`: Contains client-side validation messages.
- `successMessage`: Displays temporary submission feedback.

These states remain inside the component because they are only relevant to the Create Recipe form.

### Why This Separation?

Pinia is used for shared application data, while component-level state is used for temporary UI interactions.

This separation makes the application easier to maintain, reuse, and extend.