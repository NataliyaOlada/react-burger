import { createSelector, createSlice } from '@reduxjs/toolkit';
import { nanoid } from 'nanoid';

const initialState = {
  bun: null,
  ingredients: [],
};

const burgerConstructorSlice = createSlice({
  name: 'burgerConstructor',
  initialState,
  reducers: {
    // Добавление ингредиента
    addIngredient: {
      reducer: (state, action) => {
        state.ingredients.push(action.payload);
      },
      prepare: (ingredient) => {
        return {
          payload: {
            ...ingredient,
            key: nanoid(), // Генерируем уникальный ключ для удаления
          },
        };
      },
    },

    // Замена булки (новая заменяет старую)
    setBun: {
      reducer: (state, action) => {
        state.bun = action.payload;
      },
      prepare: (ingredient) => {
        return {
          payload: {
            ...ingredient,
            key: nanoid(), // Генерируем уникальный ключ для удаления
          },
        };
      },
    },

    // Сортировка
    reorderIngredients(state, action) {
      const { draggedKey, targetIndex } = action.payload;
      const draggedItem = state.ingredients.find((i) => i.key === draggedKey);
      if (!draggedItem) return;

      const oldIndex = state.ingredients.findIndex((i) => i.key === draggedKey);
      const newIngredients = [...state.ingredients];

      // Перемещаем элемент
      newIngredients.splice(oldIndex, 1);
      newIngredients.splice(targetIndex, 0, draggedItem);

      state.ingredients = newIngredients;
    },

    // Удаление ингредиента по ключу
    removeIngredient: (state, action) => {
      state.ingredients = state.ingredients.filter(
        (item) => item.key !== action.payload
      );
    },
  },
});

const getConstructorState = (state) => state.burgerConstructor;

export const getTotalPrice = createSelector(
  [getConstructorState],
  (constructorState) => {
    const bunPrice = constructorState?.bun ? constructorState.bun.price : 0;
    const ingredientsPrice = constructorState?.ingredients
      ? constructorState.ingredients.reduce(
          (total, ingredient) => total + ingredient.price,
          0
        )
      : 0;
    return bunPrice * 2 + ingredientsPrice;
  }
);

export const getIngredientCounts = createSelector(
  [getConstructorState],
  (constructorState) => {
    const counts = {};

    // Подсчёт обычных ингредиентов
    if (constructorState?.ingredients?.length) {
      constructorState.ingredients.forEach((item) => {
        if (!counts[item._id]) {
          counts[item._id] = 0;
        }
        counts[item._id]++;
      });
    }

    // Логика для булки: если булка есть, её счётчик = 2
    if (constructorState?.bun) {
      counts[constructorState.bun._id] = 2;
    }

    return counts;
  }
);

export const { addIngredient, setBun, removeIngredient, reorderIngredients } =
  burgerConstructorSlice.actions;

export default burgerConstructorSlice.reducer;
