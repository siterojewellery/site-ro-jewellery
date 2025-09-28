import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import "swiper/css";

export default function EventosHome() {
  return (
    <section className="w-full flex justify-center pt-4 bg-brancoPerola">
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
              <img
                src="/banner-eventos.webp"
                alt="Banner de eventos da joalheria com pessoas em um ambiente de exposição"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-black/40"></div>

              {/* --- CONTEÚDO DE TEXTO SOBREPOSTO --- */}
              <div className="absolute inset-0 flex flex-col md:flex-row justify-center md:justify-between items-center p-6 md:p-10 lg:p-16 text-white">
                
                <div className="text-left md:text-center">
                  <h2 className="font-BodoniMT text-brancoPerola text-[clamp(1.5rem,5vw,2.8rem)] leading-none">
                    CONFIRA NOSSOS
                  </h2>
                  <h2 className="font-BodoniMT text-champanheClaro text-[clamp(2rem,7vw,4rem)] leading-none mt-1">
                    EVENTOS
                  </h2>
                </div>

                <div className="hidden md:flex flex-col text-justify text-brancoPerola/90 max-w-sm">
                  <p className="text-sm lg:text-base mb-1">Descubra o encanto por trás de cada peça.</p>
                  <p className="text-sm lg:text-base mb-1">Nossos encontros revelam a arte da joalheria.</p>
                  <p className="text-sm lg:text-base">Venha viver momentos especiais conosco.</p>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
}