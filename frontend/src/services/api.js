import axios from 'axios';
export const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
export const api = axios.create({ baseURL: import.meta.env.DEV ? '' : apiBaseUrl, timeout: 120000 });
export function apiError(error) {
  if (error.code === 'ECONNABORTED') return 'The request timed out. The backend may still be processing it.';
  if (error.response) return `The backend returned HTTP ${error.response.status}.`;
  return error.message?.startsWith('Unexpected') ? error.message : 'Could not reach the backend. Check the API address and try again.';
}
