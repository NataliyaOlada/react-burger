import { createSlice } from '@reduxjs/toolkit';

import { fetchIngredients } from '@services/thunks.js';

const initialState = {
  ingredients: [],
  loading: false,
  error: null,
};

const ingredientsSlice = createSlice({
  name: 'ingredients',
  initialState,
  reducers: {
    // дополнительные редьюсеры при необходимости
  },
  selectors: {
    selectLoading: (state) => state.loading,
    selectError: (state) => state.error,
    selectIngredients: (state) => state.ingredients,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchIngredients.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchIngredients.fulfilled, (state, action) => {
        state.ingredients =
          action?.payload && 'data' in action.payload ? action.payload.data : [];
        state.loading = false;
      })
      .addCase(fetchIngredients.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      });
  },
});

export const { selectIngredients, selectLoading, selectError } =
  ingredientsSlice.selectors;

export default ingredientsSlice.reducer;
