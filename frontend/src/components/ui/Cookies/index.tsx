import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";

const CONSENT_KEY = "cookie_consent";
const CONSENT_VALUE = "accepted";

// Verifica se o consentimento já foi dado (via localStorage ou cookie)
const hasConsent = (): boolean => {
  if (typeof window === "undefined") return false;
  try {
    if (window.localStorage.getItem(CONSENT_KEY) === CONSENT_VALUE) {
      return true;
    }
  } catch (err) { /* localStorage pode estar desabilitado */ }

  const cookie = document.cookie
    .split('; ')
    .find(row => row.startsWith(`${CONSENT_KEY}=`));
  
  return cookie?.split('=')[1] === CONSENT_VALUE;
};

// Salva o consentimento
const giveConsent = (): void => {
  if (typeof window === "undefined") return;
  
  // Salva no localStorage como primeira opção
  try {
    window.localStorage.setItem(CONSENT_KEY, CONSENT_VALUE);
  } catch (err) { /* localStorage pode estar desabilitado */ }

  // Salva em um cookie como fallback
  const maxAge = 180 * 24 * 60 * 60; // 180 dias em segundos
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_KEY}=${CONSENT_VALUE}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
};

export default function Cookies() {
  const [isVisible, setIsVisible] = useState(false);

  // No primeiro carregamento, verifica se o banner deve ser exibido
  useEffect(() => {
    if (!hasConsent()) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = useCallback(() => {
    giveConsent();
    setIsVisible(false);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className="fixed bottom-0 left-0 right-0 w-full bg-champanheClaro z-50 shadow-[0_-2px_5px_rgba(0,0,0,0.08)]"
      role="dialog"
      aria-live="polite"
      aria-label="Aviso de cookies"
    >
      <div className="container mx-auto p-4 md:px-7 md:py-4">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-center">
          <p className="text-petroleo text-sm md:text-base leading-relaxed">
            Utilizamos cookies para melhorar a sua experiência no site.
            <br />
            <Link to="/politica-de-privacidade#cookies" className="underline font-bold text-black">
              Acesse a nossa Política de Cookies
            </Link>{" "}
            para saber mais.
          </p>

          <button
            onClick={handleAccept}
            className="w-full md:w-auto px-6 py-2.5 font-semibold text-sm tracking-wide border border-petroleo text-petroleo rounded-lg hover:bg-petroleo hover:text-white transition-colors duration-200"
          >
            CONTINUAR E FECHAR
          </button>
        </div>
      </div>
    </div>
  );
}