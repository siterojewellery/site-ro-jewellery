import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { useApi } from "../../../hooks/UseApi";
import { getTopCategorias } from "../../../services/CategoriaService";
import { Categoria } from "../../../services/interfaces/apiInterfaces";
import { slugify } from "../../../utils/slugify";

import "swiper/css";
import "swiper/css/navigation";

import HTTPToHTTTS from "../../../utils/https";

const CategoriaItemSkeleton = () => (
  <div className="flex flex-col items-center text-center animate-pulse">
    <div className="w-full max-w-[280px] aspect-square bg-gray-300 rounded-lg"></div>
    <div className="mt-4 h-8 w-32 bg-gray-300 rounded"></div>
  </div>
);
const CategoriasHomeSkeleton = () => (
  <section className="w-full py-4 px-4 sm:px-6 bg-brancoPerola">
    <div className="relative w-full max-w-6xl mx-auto opacity-50">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-[30px] pb-4">
        {[...Array(5)].map((_, i) => (
          <CategoriaItemSkeleton key={i} />
        ))}
      </div>
    </div>
  </section>
);

// Componente para um item individual da categoria
const CategoriaItem = ({ categoria }: { categoria: Categoria }) => {
  const categoriaSlug = slugify(categoria.nome_categoria);

  return (
    <Link
      to={`/joias?categoria=${categoriaSlug}`}
      className="flex flex-col items-center group text-center"
      aria-label={`Ver categoria: ${categoria.nome_categoria}`}
    >
      <div className="w-full max-w-[280px] aspect-square bg-brancoPerola overflow-hidden rounded-lg shadow-sm group-hover:scale-105 group-hover:shadow-lg transition-all duration-300">
        <img
          src={HTTPToHTTTS(categoria.primeiro_thumbnail || categoria.primeira_imagem) || '/placeholder.svg'}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <p className="mt-4 font-BodoniMT text-petroleo text-2xl md:text-3xl" aria-hidden="true">
        {categoria.nome_categoria}
      </p>
    </Link>
  );
};

// Componente principal do carrossel de categorias
export default function CategoriasHome() {
  const { data: topCategorias, loading, error } = useApi<Categoria[]>(getTopCategorias, 5);

  if (loading) {
    return <CategoriasHomeSkeleton />;
  }

  if (error || !Array.isArray(topCategorias)) {
    console.error("Erro ao carregar categorias ou formato de dados inválido.", error, topCategorias);
    return null;
  }

  if (error || !topCategorias || topCategorias.length === 0) {
    return null;
  }

  return (
    <section className="w-full py-4 px-4 sm:px-6 bg-brancoPerola">
      <div className="relative w-full max-w-6xl mx-auto">
        <Swiper
          modules={[Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          loop={false}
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
          className="!pb-4"
        >
          {topCategorias.map((cat) => (
            <SwiperSlide key={cat.id}>
              <CategoriaItem categoria={cat} />
            </SwiperSlide>
          ))}
          
          <SwiperSlide>
            <Link
              to="/joias"
              className="flex flex-col items-center group text-center"
            >
              <div className="w-full max-w-[280px] aspect-square bg-champanheClaro/80 flex items-center justify-center overflow-hidden rounded-lg shadow-sm group-hover:scale-105 group-hover:shadow-lg transition-all duration-300">
                <span className="font-BodoniMT text-petroleo text-xl">Ver Tudo</span>
              </div>
            </Link>
          </SwiperSlide>
        </Swiper>
        
        <button 
          className="swiper-button-prev-custom absolute top-[40%] -translate-y-1/2 -left-4 md:-left-8 z-10 p-2 bg-brancoPerola/80 rounded-full shadow-md hover:bg-brancoPerola transition-colors"
          aria-label="Categoria anterior"
        >
          <ChevronLeft className="text-petroleo" />
        </button>
        <button 
          className="swiper-button-next-custom absolute top-[40%] -translate-y-1/2 -right-4 md:-right-8 z-10 p-2 bg-brancoPerola/80 rounded-full shadow-md hover:bg-brancoPerola transition-colors"
          aria-label="Próxima Categoria"
        >
          <ChevronRight className="text-petroleo" />
        </button>
      </div>
    </section>
  );
}