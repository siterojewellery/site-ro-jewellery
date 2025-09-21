import { Categoria } from "../../../services/interfaces/apiInterfaces";

interface FiltrosProps {
  categorias: Categoria[];
  categoriaAtiva: string;
  onFiltroClick: (id: string) => void;
}

export default function Filtros({ categorias, categoriaAtiva, onFiltroClick }: FiltrosProps) {
  if (!categorias || categorias.length === 0) {
    return <div>Carregando filtros...</div>;
  }

  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar whitespace-nowrap snap-x snap-mandatory sm:flex-wrap sm:overflow-visible">
      <button
        onClick={() => onFiltroClick("todos")}
        className={`
          inline-flex shrink-0 snap-start
          px-4 py-2 text-[95%] font-MontserratRegular transition-all duration-200 ease-in-out
          rounded-lg
          ${
            categoriaAtiva === "todos"
              ? "bg-petroleo text-white shadow-md scale-105"
              : "bg-brancoPerola text-petroleo hover:bg-douradoFosco hover:text-white hover:shadow-lg hover:scale-105"
          }`}
      >
        Ver todas
      </button>
      {categorias.map(({ id, nome_categoria }) => (
        <button
          key={id}
          onClick={() => onFiltroClick(id)}
          className={`
            inline-flex shrink-0 snap-start
            px-4 py-2 text-[95%] font-MontserratRegular transition-all duration-200 ease-in-out
            rounded-lg
            ${
              categoriaAtiva === id
                ? "bg-petroleo text-white shadow-md scale-105"
                : "bg-brancoPerola text-petroleo hover:bg-douradoFosco hover:text-white hover:shadow-lg hover:scale-105"
            }`}
        >
          {nome_categoria}
        </button>
      ))}
    </div>
  );
}