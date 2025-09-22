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

// Função para inicializar o token e obter o CSRF token
async function initializeApiClient(): Promise<void> {
  try {
    // Obtém o CSRF token primeiro
    const csrfResponse = await axios.get(`${API_URL}init/`, { withCredentials: true });
    const csrfToken = csrfResponse.headers['set-cookie']?.find(cookie => cookie.includes('csrftoken'))?.split(';')[0]?.split('=')[1];
    if (csrfToken) {
      apiClient.defaults.headers['X-CSRFToken'] = csrfToken;
    }
    // Chama /api/init/ para definir o cookie request_token
    await apiClient.get('init/');
    console.log('Token inicializado com sucesso');
  } catch (error) {
    console.error('Erro ao inicializar o token:', error);
    throw error;
  }
}

export { apiClient, initializeApiClient };