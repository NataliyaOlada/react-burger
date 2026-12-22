import { createAsyncThunk } from '@reduxjs/toolkit';

import { host } from '@utils/constants.js';

export const fetchIngredients = createAsyncThunk('ingredients/fetch', async () => {
  const response = await fetch(host + '/api/ingredients');
  return response.json();
});

export const createOrder = createAsyncThunk(
  'order/create',
  async (ingredients, { rejectWithValue }) => {
    const response = await fetch(host + '/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: localStorage.getItem('accessToken'),
      },
      body: JSON.stringify({ ingredients }),
    });
    if (!response.ok) {
      return rejectWithValue('Ошибка при создании заказа');
    }
    return await response.json();
  }
);
