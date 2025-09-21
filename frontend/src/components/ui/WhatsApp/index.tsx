import { SiWhatsapp } from '@icons-pack/react-simple-icons';

interface WhatsAppProps {
  phone?: string;
  message?: string;
  position?: 'right' | 'left';
  className?: string;
}

export default function WhatsApp({
  phone = "5521984744189", // Número padrão
  message = "Olá! Gostaria de mais informações.", // Mensagem padrão
  position = "right",
  className = ""
}: WhatsAppProps) {
  const href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  const positionClasses = position === 'left' ? 'left-4' : 'right-4';

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Falar no WhatsApp"
      // Classes base + posicionamento + classes customizadas
      className={`
        fixed bottom-40 ${positionClasses} z-40
        grid place-items-center
        w-14 h-14 md:w-16 md:h-16
        bg-douradoFosco rounded-full
        shadow-lg hover:shadow-xl
        opacity-80 hover:opacity-100
        transform hover:-translate-y-1 transition-all duration-200
        ${className}
      `}
    >
      <SiWhatsapp size="60%" color="white" />
    </a>
  );
}