import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

// Importação dos estilos do Swiper
import "swiper/css";

export default function EventosHome() {
  return (
    <section className="w-full flex justify-center py-8 bg-brancoPerola">
      <div className="w-full max-w-6xl px-4">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          autoplay={{
            delay: 5000,
            disableOnInteraction: true,
          }}
          loop={true}
          className="w-full h-[150px] sm:h-[200px] md:h-[280px] lg:h-[320px] rounded-lg overflow-hidden"
        >
          <SwiperSlide>
            <Link to="/eventos" className="block w-full h-full relative group">
              {/* Imagem de Fundo */}
              <img
                src="/banner-eventos.webp"
                alt="Banner de eventos da joalheria com pessoas em um ambiente de exposição"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
              />
              {/* Overlay escuro para melhor legibilidade */}
              <div className="absolute inset-0 bg-black/30"></div>

              {/* Conteúdo de Texto Sobreposto */}
              <div className="absolute inset-0 flex flex-col md:flex-row justify-center md:justify-between items-center p-6 md:p-10 lg:p-16 text-white">
                
                {/* Texto Principal (Esquerda) */}
                <div className="text-center md:text-left">
                  <h2 className="font-BodoniMT text-brancoPerola text-[clamp(1.5rem,5vw,2.8rem)] leading-none">
                    CONFIRA NOSSOS
                  </h2>
                  <h2 className="font-BodoniMT text-champanheClaro text-[clamp(2rem,7vw,4rem)] leading-none mt-1">
                    EVENTOS
                  </h2>
                </div>

                {/* Texto Secundário (Direita - escondido em mobile) */}
                <div className="hidden md:flex flex-col items-end text-right text-brancoPerola/90 max-w-sm">
                  <p className="text-sm lg:text-base">Descubra o encanto por trás de cada peça.</p>
                  <p className="text-sm lg:text-base">Nossos encontros revelam a arte da joalheria.</p>
                  <p className="text-sm lg:text-base">Venha viver momentos especiais conosco.</p>
                </div>
              </div>
            </Link>
          </SwiperSlide>
          
          {/* Você pode adicionar mais <SwiperSlide> aqui no futuro se quiser */}

        </Swiper>
      </div>
    </section>
  );
}