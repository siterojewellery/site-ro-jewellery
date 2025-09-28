import { createPortal } from "react-dom";
import { X, Info, CheckCircle, AlertTriangle } from "lucide-react";
import { JSX } from "react";

type DialogType = 'info' | 'success' | 'warning';

interface AlertDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  type?: DialogType;
}

const icons: { [key in DialogType]: JSX.Element } = {
  info: <Info size={24} className="text-petroleo" />,
  success: <CheckCircle size={24} className="text-green-600" />,
  warning: <AlertTriangle size={24} className="text-yellow-600" />,
};

export default function AlertDialog({ isOpen, onClose, title, message, type = 'info' }: AlertDialogProps) {
  if (!isOpen) return null;

  const Icon = icons[type];

  return createPortal(
    <div
      className="fixed inset-0 bg-black/40 grid place-items-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-brancoPerola rounded-lg border border-petroleo/20 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-petroleo/10">
          <h3 className="font-BodoniMT text-lg flex items-center gap-2">
            {Icon}
            {title}
          </h3>
          <button onClick={onClose} aria-label="Fechar" className="text-petroleo hover:opacity-75">
            <X size={24} />
          </button>
        </div>
        <div className="p-4">
          <p className="text-petroleo/90">{message}</p>
        </div>
        <div className="flex justify-end p-4 border-t border-petroleo/10">
          <button
            onClick={onClose}
            className="h-9 px-6 rounded-md bg-petroleo text-white font-bold text-sm hover:bg-petroleo/90 transition-colors"
          >
            OK
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}