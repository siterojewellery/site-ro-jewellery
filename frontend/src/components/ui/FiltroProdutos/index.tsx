import { useEffect, useState } from "react";
import { X } from "lucide-react";

interface FiltroProdutosProps {
  open: boolean;
  onClose: () => void;
  onApply: (payload: { precoMin?: string, precoMax?: string }) => void;
  onResetAll?: () => void;
  initial?: {
    precoMin?: string;
    precoMax?: string;
  };
}

export default function FiltroProdutos({
  open,
  onClose,
  onApply,
  onResetAll,
  initial = {},
}: FiltroProdutosProps) {
  const [precoMin, setPrecoMin] = useState(initial.precoMin ?? "");
  const [precoMax, setPrecoMax] = useState(initial.precoMax ?? "");

  useEffect(() => {
    if (open) {
      setPrecoMin(initial.precoMin ?? "");
      setPrecoMax(initial.precoMax ?? "");
    }
  }, [open, initial.precoMin, initial.precoMax]);

  const clampNonNegative = (setter: React.Dispatch<React.SetStateAction<string>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    if (v === "") return setter("");
    const n = Number(v);
    setter(n < 0 ? "0" : v);
  };

  const rangeErr = (min: string, max: string) =>
    min !== "" && max !== "" && Number(min) > Number(max);

  const precoRangeError = rangeErr(precoMin, precoMax);
  const hasAnyError = precoRangeError;

  const aplicar = () => {
    if (hasAnyError) return;
    onApply?.({ precoMin, precoMax });
    onClose?.();
  };

  const limpar = () => {
    setPrecoMin("");
    setPrecoMax("");
    onApply?.({ precoMin: "", precoMax: "" });
    onResetAll?.();
    onClose?.();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} aria-hidden />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl p-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-BodoniMT text-2xl text-petroleo">Filtros</h2>
          <button onClick={onClose} className="p-2 rounded hover:bg-brancoPerola" aria-label="Fechar filtros">
            <X className="w-5 h-5 text-petroleo" />
          </button>
        </div>
        <div className="mb-6">
          <span className="block text-sm text-petroleo mb-2 font-MontserratRegular">Preço (R$)</span>
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              placeholder="Min"
              value={precoMin}
              onChange={clampNonNegative(setPrecoMin)}
              className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-douradoFosco"
            />
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              placeholder="Max"
              value={precoMax}
              onChange={clampNonNegative(setPrecoMax)}
              className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-douradoFosco"
            />
          </div>
          {precoRangeError && (
            <p className="text-xs text-red-600 mt-1 font-MontserratRegular">
              O preço mínimo não pode ser maior que o preço máximo.
            </p>
          )}
        </div>
        <div className="flex items-center justify-between gap-3">
          <button
            onClick={limpar}
            className="px-4 py-2 rounded-lg border border-douradoFosco text-petroleo font-MontserratRegular hover:bg-brancoPerola"
          >
            Limpar
          </button>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-gray-100 text-petroleo font-MontserratRegular hover:bg-gray-200"
            >
              Cancelar
            </button>
            <button
              onClick={aplicar}
              disabled={hasAnyError}
              className={`px-4 py-2 rounded-lg font-MontserratRegular ${
                hasAnyError
                  ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                  : "bg-petroleo text-white hover:bg-[#25384d]"
              }`}
            >
              Aplicar filtros
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}