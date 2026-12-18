import { createAsyncThunk } from '@reduxjs/toolkit';

import { API } from '@utils/api.js';

export const fetchIngredients = createAsyncThunk('ingredients/fetch', async () => {
  const response = await fetch(API + '/api/ingredients');
  return response.json();
});

export const createOrder = createAsyncThunk(
  'order/create',
  async (ingredients, { rejectWithValue }) => {
    const response = await fetch(API + '/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ingredients }),
    });
    if (!response.ok) {
      return rejectWithValue('Ошибка при создании заказа');
    }
    return await response.json();
  }
);
