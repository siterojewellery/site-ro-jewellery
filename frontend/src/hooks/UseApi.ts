import { useState, useEffect, useCallback } from "react";
import { ApiFunc, UseApiReturn } from "./interfaces/UseApiInterfaces";
import { ensureInitialized } from "../services/api/apiClient";

// Define quanto tempo o cache é válido (em milissegundos). 10 minutos = 600000
const CACHE_TTL = 10 * 60 * 1000;

export function useApi<T>(apiFunc: ApiFunc<T>, ...params: any[]): UseApiReturn<T> {
  const cacheKey = `${apiFunc.name}-${JSON.stringify(params)}`;

  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    // 0. Espere a inicialização da API antes de qualquer outra coisa
    try {
      await ensureInitialized();
    } catch (initError) {
      console.error("Falha na inicialização da API, cancelando fetch.", initError);
      setError(initError as Error);
      setLoading(false);
      return; // Não continue se a inicialização falhar
    }
    // 1. Tentar ler do cache
    try {
      const cachedItem = localStorage.getItem(cacheKey);
      if (cachedItem) {
        const { timestamp, data: cachedData } = JSON.parse(cachedItem);
        
        // Se o cache ainda for válido, use-o e encerre
        if (Date.now() - timestamp < CACHE_TTL) {
          setData(cachedData);
          setLoading(false);
          return;
        }
      }
    } catch (e) {
      console.warn("Falha ao ler o cache do localStorage", e);
    }

    // 2. Se não houver cache válido, buscar na API
    setLoading(true);
    try {
      const response = await apiFunc(...params);
      setData(response.data);

      // 3. Salvar o resultado no cache
      try {
        const itemToCache = {
          timestamp: Date.now(),
          data: response.data,
        };
        localStorage.setItem(cacheKey, JSON.stringify(itemToCache));
      } catch (e) {
        console.warn("Falha ao salvar no cache do localStorage", e);
      }
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiFunc, JSON.stringify(params)]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error };
}