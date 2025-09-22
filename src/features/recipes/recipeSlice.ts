import { createSlice, nanoid } from '@reduxjs/toolkit';
import { type Recipe } from './RecipeTypes';

type RecipeState = {
  recipes: Recipe[];
};

const initialState: RecipeState = { recipes: [] };

const recipeSlice = createSlice({
  name: 'recipes',
  initialState,
  reducers: {
    addRecipe: {
      reducer(state, action) {
        state.recipes.push(action.payload);
      },
      prepare(data: Omit<Recipe, 'id'>) {
        return { payload: { id: nanoid(), ...data } };
      },
    },
    updateRecipe(state, action) {
      const { id, updates } = action.payload;
      const i = state.recipes.findIndex((r) => r.id === id);
      if (i !== -1) state.recipes[i] = { ...state.recipes[i], ...updates };
    },
    deleteRecipe(state, action) {
      state.recipes = state.recipes.filter((r) => r.id !== action.payload);
    },
  },
});

export const { addRecipe, updateRecipe, deleteRecipe } = recipeSlice.actions;
export default recipeSlice.reducer;
