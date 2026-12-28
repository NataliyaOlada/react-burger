import { api } from '@utils/api.js';
import { request } from '@utils/request.js';

// Функция проверки наличия токена
export function isTokenExists() {
  return !!localStorage.getItem('accessToken');
}

export async function fetchWithRefresh(endpoint, options) {
  try {
    return await request(endpoint, options);
  } catch (error) {
    if (error.statusCode === 401 || error.statusCode === 403) {
      const refreshData = await api.refreshToken();

      return request(endpoint, {
        ...options,
        headers: {
          ...options.headers,
          Authorization: refreshData.accessToken,
        },
      });
    } else {
      throw error;
    }
  }
}
