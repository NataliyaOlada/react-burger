import { request } from '@utils/request.js';
import { fetchWithRefresh } from '@utils/tokens.js';

async function login(formData) {
  const response = await request('auth/login', {
    body: JSON.stringify(formData),
  });

  if (response?.accessToken) {
    localStorage.setItem('accessToken', response.accessToken);
  }
  if (response?.refreshToken) {
    localStorage.setItem('refreshToken', response.refreshToken);
  }

  return response;
}

async function register(formData) {
  const response = await request('auth/register', {
    body: JSON.stringify(formData),
  });

  if (response?.accessToken) {
    localStorage.setItem('accessToken', response.accessToken);
  }
  if (response?.refreshToken) {
    localStorage.setItem('refreshToken', response.refreshToken);
  }

  return response;
}

async function getUser() {
  return await fetchWithRefresh('auth/user', {
    method: 'GET',
    headers: {
      Authorization: localStorage.getItem('accessToken'),
    },
  });
}

async function patchUser(formData) {
  return await fetchWithRefresh('auth/user', {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: localStorage.getItem('accessToken'),
    },
    body: JSON.stringify(formData),
  });
}

async function refreshToken() {
  const refreshData = await request('auth/token', {
    body: JSON.stringify({
      token: localStorage.getItem('refreshToken'),
    }),
  });

  localStorage.setItem('refreshToken', refreshData.accessToken);
  localStorage.setItem('refreshToken', refreshData.refreshToken);

  return refreshData;
}

async function logout() {
  const response = await request('auth/logout', {
    body: JSON.stringify({
      token: localStorage.getItem('refreshToken'),
    }),
  });

  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');

  return response;
}

async function passwordReset(formData) {
  const response = await request('password-reset', {
    body: JSON.stringify(formData),
  });

  localStorage.setItem('passwordResetRequested', response?.success ? 'true' : 'false');

  return response;
}

async function passwordResetReset(formData) {
  const response = await request('password-reset/reset', {
    body: JSON.stringify(formData),
  });

  localStorage.setItem(
    'passwordResetResetRequested',
    response?.success ? 'true' : 'false'
  );

  return response;
}

export const api = {
  login,
  register,
  getUser,
  refreshToken,
  logout,
  passwordReset,
  passwordResetReset,
  patchUser,
};
