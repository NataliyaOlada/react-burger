import { configureStore } from '@reduxjs/toolkit';

import userReducer from '../services/user/slice';
import burgerConstructorReducer from './slices/burgerConstructorSlice';
import ingredientsReducer from './slices/ingredientsSlice';
import orderReducer from './slices/orderSlice';
import selectedIngredientReducer from './slices/selectedIngredientSlice';

export const store = configureStore({
  reducer: {
    ingredients: ingredientsReducer,
    selectedIngredient: selectedIngredientReducer,
    order: orderReducer,
    burgerConstructor: burgerConstructorReducer,
    user: userReducer,
  },
});
