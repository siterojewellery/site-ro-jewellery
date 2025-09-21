import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { useApi } from "../../../hooks/UseApi";
import { getTopCategorias } from "../../../services/CategoriaService";
import { Categoria } from "../../../services/interfaces/apiInterfaces";

// Importação dos estilos do Swiper
import "swiper/css";
import "swiper/css/navigation";

// Componente para um item individual da categoria
const CategoriaItem = ({ categoria }: { categoria: Categoria }) => {
  return (
    <Link
      to={`/joias?categoriaId=${categoria.id}`}
      className="flex flex-col items-center group text-center"
    >
      <div className="w-full max-w-[280px] aspect-square bg-brancoPerola overflow-hidden rounded-lg shadow-sm group-hover:scale-105 group-hover:shadow-lg transition-all duration-300">
        <img
          src={categoria.primeira_imagem || '/placeholder.svg'}
          alt={categoria.nome_categoria}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <p className="mt-4 font-BodoniMT text-petroleo text-2xl md:text-3xl">
        {categoria.nome_categoria}
      </p>
    </Link>
  );
};

// Componente principal do carrossel de categorias
export default function CategoriasHome() {
  const { data: topCategorias, loading, error } = useApi<Categoria[]>(getTopCategorias, 5); // Busca o TOP 5

  if (loading) {
    return <section className="w-full py-12 text-center"><p>Carregando categorias...</p></section>;
  }

  if (error || !topCategorias || topCategorias.length === 0) {
    // Não renderiza nada se houver erro ou não vierem categorias
    return null;
  }

  return (
    <section className="w-full py-12 px-4 sm:px-6 bg-brancoPerola">
      <div className="relative w-full max-w-6xl mx-auto">
        <Swiper
          modules={[Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          navigation={{
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1280: { slidesPerView: 5 },
          }}
          className="!pb-4" // Adiciona padding-bottom para a paginação não cortar o texto
        >
          {topCategorias.map((cat) => (
            <SwiperSlide key={cat.id}>
              <CategoriaItem categoria={cat} />
            </SwiperSlide>
          ))}
          
          {/* Card estático para "Todas as Categorias" */}
          <SwiperSlide>
            <Link
              to="/joias"
              className="flex flex-col items-center group text-center"
            >
              <div className="w-full max-w-[280px] aspect-square bg-champanheClaro/80 flex items-center justify-center overflow-hidden rounded-lg shadow-sm group-hover:scale-105 group-hover:shadow-lg transition-all duration-300">
                <span className="font-BodoniMT text-petroleo text-xl">Ver Tudo</span>
              </div>
              <p className="mt-4 font-BodoniMT text-petroleo text-2xl md:text-3xl">
                Todas as Categorias
              </p>
            </Link>
          </SwiperSlide>
        </Swiper>
        
        {/* Botões de Navegação Customizados */}
        <button className="swiper-button-prev-custom absolute top-1/2 -translate-y-1/2 -left-4 md:-left-8 z-10 p-2 bg-brancoPerola/80 rounded-full shadow-md hover:bg-brancoPerola transition-colors">
          <ChevronLeft className="text-petroleo" />
        </button>
        <button className="swiper-button-next-custom absolute top-1/2 -translate-y-1/2 -right-4 md:-right-8 z-10 p-2 bg-brancoPerola/80 rounded-full shadow-md hover:bg-brancoPerola transition-colors">
          <ChevronRight className="text-petroleo" />
        </button>
      </div>
    </section>
  );
}