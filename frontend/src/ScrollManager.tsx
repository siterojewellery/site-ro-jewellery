import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    // Atraso para garantir que a página tenha tempo de renderizar o novo conteúdo
    const timer = setTimeout(() => {
      if (location.hash) {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        window.scrollTo(0, 0);
      }
    }, 100); // 100ms de atraso é geralmente suficiente

    return () => clearTimeout(timer); // Limpa o timer se o componente for desmontado
  }, [location]); // Roda sempre que a localização (pathname ou hash) mudar

  return null;
}