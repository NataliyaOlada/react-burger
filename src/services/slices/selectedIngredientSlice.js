import { createSlice } from '@reduxjs/toolkit';

const selectedIngredientSlice = createSlice({
  name: 'selectedIngredient',
  initialState: null,
  reducers: {
    setSelectedIngredient: (state, action) => {
      return action.payload;
    },
    clearSelectedIngredient: () => {
      return null;
    },
  },
});

export const { setSelectedIngredient, clearSelectedIngredient } =
  selectedIngredientSlice.actions;
export default selectedIngredientSlice.reducer;
