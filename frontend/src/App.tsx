import { useEffect, useState } from 'react';
import AppRouter from "./Router";
import { CartProvider } from "./context/CartContext";
import { CheckoutProvider } from "./context/CheckoutContext";
import { apiClient, initializeApiClient } from './services/api/apiClient';

export default function App() {
  const [isInitialized, setIsInitialized] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  useEffect(() => {
    initializeApiClient()
      .then(() => {
        setIsInitialized(true);
      })
      .catch(error => {
        console.error('Falha ao inicializar a API:', error);
        setError('Não foi possível conectar ao servidor. Tente novamente mais tarde.');
      });
  }, []);

  if (error) {
    return <div>{error}</div>;
  }

  if (!isInitialized) {
    return <div>Carregando...</div>;
  }

  return (
    <CartProvider>
      <CheckoutProvider>
        <AppRouter />
      </CheckoutProvider>
    </CartProvider>
  );
}