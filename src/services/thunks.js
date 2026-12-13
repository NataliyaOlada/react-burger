import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchIngredients = createAsyncThunk('ingredients/fetch', async () => {
  const response = await fetch(
    'https://new-stellarburgers.education-services.ru/api/ingredients'
  );
  return response.json();
});

export const createOrder = createAsyncThunk(
  'order/create',
  async (ingredients, { rejectWithValue }) => {
    const response = await fetch(
      'https://new-stellarburgers.education-services.ru/api/orders',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ingredients }),
      }
    );
    if (!response.ok) {
      return rejectWithValue('Ошибка при создании заказа');
    }
    return await response.json();
  }
);
