import { createAsyncThunk } from '@reduxjs/toolkit';

import { setIsAuthChecked, setUser } from '@services/user/slice.js';
import { api } from '@utils/api.js';
import { isTokenExists } from '@utils/tokens.js';

export const login = createAsyncThunk('user/login', async (formData, thunkApi) => {
  try {
    const response = await api.login(formData);
    return response.user;
  } catch (error) {
    return thunkApi.rejectWithValue(error?.message || 'Не удалось выполнить вход.');
  }
});

export const register = createAsyncThunk('user/register', async (formData, thunkApi) => {
  try {
    const response = await api.register(formData);
    return response.user;
  } catch (error) {
    return thunkApi.rejectWithValue(
      error?.message || 'Не удалось выполнить регистрацию.'
    );
  }
});

export const getUser = createAsyncThunk('user/getUser', async (_, thunkApi) => {
  try {
    const response = await api.getUser();
    return response.user;
  } catch (error) {
    return thunkApi.rejectWithValue(
      error?.message || 'Не удалось получить пользователя.'
    );
  }
});

export const updateUser = createAsyncThunk(
  'user/patchUser',
  async (formData, thunkApi) => {
    try {
      const response = await api.patchUser(formData);
      return response.user;
    } catch (error) {
      return thunkApi.rejectWithValue(error?.message || 'Не удалось обновить данные.');
    }
  }
);

export const logout = createAsyncThunk('user/logout', async (_, thunkApi) => {
  try {
    await api.logout();
  } catch (error) {
    return thunkApi.rejectWithValue(error?.message || 'Не удалось выйти из системы.');
  }
});

export const checkUserAuth = createAsyncThunk(
  'user/checkUserAuth',
  async (_, { dispatch }) => {
    try {
      if (isTokenExists()) {
        const response = await api.getUser();
        dispatch(setUser(response.user));
      }
    } finally {
      dispatch(setIsAuthChecked(true));
    }
  }
);

export const passwordReset = createAsyncThunk(
  'password-reset',
  async (formData, thunkApi) => {
    try {
      await api.passwordReset(formData);
    } catch (error) {
      return thunkApi.rejectWithValue(error?.message || 'Не удалось отправить email.');
    }
  }
);

export const passwordResetReset = createAsyncThunk(
  'password-reset/reset',
  async (formData, thunkApi) => {
    try {
      await api.passwordResetReset(formData);
    } catch (error) {
      return thunkApi.rejectWithValue(
        error?.message || 'Не удалось восстановить пароль.'
      );
    }
  }
);
