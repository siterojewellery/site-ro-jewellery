// frontend/src/components/ui/FiltroProdutos/index.tsx
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Categoria } from "../../../services/interfaces/apiInterfaces";

interface FiltroProdutosProps {
  open: boolean;
  onClose: () => void;
  onApply: (payload: { precoMin?: string; precoMax?: string; categoriaId?: string }) => void;
  onResetAll?: () => void;
  categorias: Categoria[];
  categoriaInicialId?: string;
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
  categorias,
  categoriaInicialId,
  initial = {},
}: FiltroProdutosProps) {
  const [precoMin, setPrecoMin] = useState(initial.precoMin ?? "");
  const [precoMax, setPrecoMax] = useState(initial.precoMax ?? "");
  const [categoriaId, setCategoriaId] = useState(categoriaInicialId ?? "");

  useEffect(() => {
    if (open) {
      setPrecoMin(initial.precoMin ?? "");
      setPrecoMax(initial.precoMax ?? "");
      setCategoriaId(categoriaInicialId ?? "todos");
    }
  }, [open, initial.precoMin, initial.precoMax, categoriaInicialId]);
  
  const clampNonNegative = (setter: React.Dispatch<React.SetStateAction<string>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    if (v === "") return setter("");
    const n = Number(v);
    setter(n < 0 ? "0" : v);
  };

  const precoRangeError = precoMin !== "" && precoMax !== "" && Number(precoMin) > Number(precoMax);

  const aplicar = () => {
    if (precoRangeError) return;
    onApply?.({ precoMin, precoMax, categoriaId });
    onClose?.();
  };

  const limpar = () => {
    setPrecoMin("");
    setPrecoMax("");
    setCategoriaId("todos");
    onApply?.({ precoMin: "", precoMax: "", categoriaId: "todos" });
    onResetAll?.();
    onClose?.();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} aria-hidden />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl p-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-BodoniMT text-2xl text-petroleo">Filtros</h2>
          <button onClick={onClose} className="p-2 rounded hover:bg-brancoPerola" aria-label="Fechar filtros">
            <X className="w-5 h-5 text-petroleo" />
          </button>
        </div>

        {/* FILTRO DE CATEGORIA */}
        <div className="mb-6">
            <label htmlFor="categoria-select" className="block text-sm text-petroleo mb-2 font-MontserratRegular">Categoria</label>
            <select
                id="categoria-select"
                value={categoriaId}
                onChange={(e) => setCategoriaId(e.target.value)}
                className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-douradoFosco bg-white"
            >
                <option value="todos">Todas as Categorias</option>
                {categorias.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.nome_categoria}</option>
                ))}
            </select>
        </div>

        {/* FILTRO DE PREÇO */}
        <div className="mb-8">
          <span className="block text-sm text-petroleo mb-2 font-MontserratRegular">Preço (R$)</span>
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number" inputMode="decimal" min="0" step="0.01" placeholder="Mínimo"
              value={precoMin} onChange={clampNonNegative(setPrecoMin)}
              className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-douradoFosco"
            />
            <input
              type="number" inputMode="decimal" min="0" step="0.01" placeholder="Máximo"
              value={precoMax} onChange={clampNonNegative(setPrecoMax)}
              className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-douradoFosco"
            />
          </div>
          {precoRangeError && (<p className="text-xs text-red-600 mt-1">O preço mínimo não pode ser maior que o máximo.</p>)}
        </div>

        {/* BOTÕES DE AÇÃO */}
        <div className="flex items-center justify-between gap-3 border-t pt-4">
          <button onClick={limpar} className="px-4 py-2 rounded-lg border border-douradoFosco text-petroleo font-MontserratRegular hover:bg-brancoPerola">
            Limpar Filtros
          </button>
          <div className="flex gap-3">
            <button onClick={onClose} className="px-4 py-2 rounded-lg bg-gray-100 text-petroleo font-MontserratRegular hover:bg-gray-200">
              Cancelar
            </button>
            <button
              onClick={aplicar} disabled={precoRangeError}
              className={`px-4 py-2 rounded-lg font-MontserratRegular ${precoRangeError ? "bg-gray-300 text-gray-600 cursor-not-allowed" : "bg-petroleo text-white hover:bg-[#25384d]"}`}
            >
              Aplicar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}