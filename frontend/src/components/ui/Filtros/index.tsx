// frontend/src/components/ui/Filtros/index.tsx
import { Categoria } from "../../../services/interfaces/apiInterfaces";
import { slugify } from "../../../utils/slugify";

interface FiltrosProps {
  categorias: Categoria[];
  categoriaAtivaSlug: string;
  onFiltroClick: (slug: string) => void;
}

export default function Filtros({ categorias, categoriaAtivaSlug, onFiltroClick }: FiltrosProps) {
  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar whitespace-nowrap snap-x snap-mandatory sm:flex-wrap sm:overflow-visible">
      <button
        onClick={() => onFiltroClick("todos")}
        className={`inline-flex shrink-0 snap-start px-4 py-2 text-[95%] font-MontserratRegular transition-all duration-200 ease-in-out rounded-lg ${
          categoriaAtivaSlug === "todos"
            ? "bg-petroleo text-white shadow-md scale-105"
            : "bg-brancoPerola text-petroleo hover:bg-douradoFosco hover:text-white hover:shadow-lg hover:scale-105"
        }`}
      >
        Ver todas
      </button>
      {categorias.map((categoria) => {
        const slug = slugify(categoria.nome_categoria);
        return (
          <button
            key={categoria.id}
            onClick={() => onFiltroClick(slug)}
            className={`inline-flex shrink-0 snap-start px-4 py-2 text-[95%] font-MontserratRegular transition-all duration-200 ease-in-out rounded-lg ${
              categoriaAtivaSlug === slug
                ? "bg-petroleo text-white shadow-md scale-105"
                : "bg-brancoPerola text-petroleo hover:bg-douradoFosco hover:text-white hover:shadow-lg hover:scale-105"
            }`}
          >
            {categoria.nome_categoria}
          </button>
        );
      })}
    </div>
  );
}