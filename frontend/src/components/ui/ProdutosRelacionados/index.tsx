import { useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProdutoListItem } from "../../../services/interfaces/apiInterfaces";
import ProdutoCard from "../ProdutoCard";

import "swiper/css";
import "swiper/css/navigation";

interface ProdutosRelacionadosProps {
  produtos: ProdutoListItem[];
}

export default function ProdutosRelacionados({ produtos }: ProdutosRelacionadosProps) {
  const navigationId = useMemo(() => `related-${Math.random().toString(36).substring(2, 9)}`, []);

  if (!produtos || produtos.length === 0) {
    return null;
  }

  return (
    <section className="py-12 bg-brancoPerola">
      <div className="container mx-auto px-4 border-t border-petroleo/20">
        <h2 className="text-3xl md:text-4xl font-BodoniMT text-petroleo mt-4 mb-8 text-center">
          Você também pode gostar
        </h2>
        <div className="relative">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            navigation={{
              nextEl: `.swiper-button-next-${navigationId}`,
              prevEl: `.swiper-button-prev-${navigationId}`,
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
          >
            {produtos.map((produto) => (
              <SwiperSlide key={produto.id}>
                <ProdutoCard produto={produto} />
              </SwiperSlide>
            ))}
          </Swiper>
          <button className={`swiper-button-prev-${navigationId} mb-4 absolute top-1/3 -translate-y-0 -left-4 z-10 p-2 bg-douradoFosco/80 rounded-full shadow-md hover:bg-douradoFosco transition-colors text-white`}>
            <ChevronLeft />
          </button>
          <button className={`swiper-button-next-${navigationId} mb-4 absolute top-1/3 -translate-y-0 -right-4 z-10 p-2 bg-douradoFosco/80 rounded-full shadow-md hover:bg-douradoFosco transition-colors text-white`}>
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}