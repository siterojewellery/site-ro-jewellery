import { useEffect } from "react";
import { X } from "lucide-react";
import HTTPToHTTTS from "../../../utils/https";

interface ImagePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
}

export default function ImagePreviewModal({ isOpen, onClose, imageUrl }: ImagePreviewModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <button 
        className="absolute top-4 right-4 text-white hover:opacity-80 transition-opacity"
        aria-label="Fechar preview"
        onClick={onClose}
      >
        <X size={32} />
      </button>
      <div 
        className="relative w-full h-full max-w-4xl max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <img 
          src={HTTPToHTTTS(imageUrl)} 
          alt="Preview da joia" 
          className="w-full h-full object-contain"
        />
      </div>
    </div>
  );
}