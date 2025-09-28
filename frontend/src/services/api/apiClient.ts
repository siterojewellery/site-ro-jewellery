import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';

const API_URL: string = import.meta.env.VITE_API_URL ?? '';

if (!API_URL) {
  throw new Error('A variável de ambiente VITE_API_URL deve estar definida.');
}

const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
} as AxiosRequestConfig);

let initializationPromise: Promise<void> | null = null;

// Função para inicializar o token e obter o CSRF token
async function initializeApiClient(): Promise<void> {
  try {
    await apiClient.get('/init/');
    function getCookie(name: string): string | null {
        if (document.cookie && document.cookie !== '') {
            const cookies = document.cookie.split(';');
            for (let i = 0; i < cookies.length; i++) {
                const cookie = cookies[i].trim();
                if (cookie.substring(0, name.length + 1) === (name + '=')) {
                    return decodeURIComponent(cookie.substring(name.length + 1));
                }
            }
        }
        return null;
    }

    const csrfToken = getCookie('csrftoken');
    if (csrfToken) {
      apiClient.defaults.headers.common['X-CSRFToken'] = csrfToken;
    }

  } catch (error) {
    console.error('Erro ao inicializar o API Client:', error);
    throw error;
  }
}

const ensureInitialized = (): Promise<void> => {
  if (!initializationPromise) {
    initializationPromise = initializeApiClient();
  }
  return initializationPromise;
};

export { apiClient, ensureInitialized };