import { useNavigate } from "react-router-dom";

export default function BlocoThreeImages() {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate("/para-voce");
  };

  return (
    <section className="bg-brancoPerola w-full py-4 px-4 sm:px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col xl:flex-row items-center gap-8 xl:gap-12">
          
          {/* --- Bloco de Imagens --- */}
          {/* Layout empilhado em mobile, grid complexo em desktop */}
          <div className="w-full xl:w-1/2 flex flex-col xl:flex-row gap-4">
            {/* Imagem vertical (à esquerda no desktop) */}
            <div className="w-full xl:w-2/5 flex-shrink-0">
              <img
                src="/home-bloco-img-1.webp"
                alt="Anel de prata com design orgânico sobre fundo preto"
                className="w-full h-80 xl:h-[480px] object-cover rounded-lg shadow-md"
                fetchPriority="high"
                width="640" height="480"
              />
            </div>
            {/* Imagens horizontais empilhadas (à direita no desktop) */}
            <div className="w-full xl:w-3/5 flex flex-col gap-4">
              <img
                src="/home-bloco-img-2.webp"
                alt="Artesã finalizando o polimento de um anel"
                className="w-full h-48 xl:h-[232px] object-cover rounded-lg shadow-md"
                loading="lazy"
                width="640" height="480"
              />
              <img
                src="/home-bloco-img-3.webp"
                alt="Chaveiro personalizado com rolha de vinho e a inscrição 'made with love'"
                className="w-full h-48 xl:h-[232px] object-cover rounded-lg shadow-md"
                loading="lazy"
                width="640" height="480"
              />
            </div>
          </div>

          {/* --- Bloco de Texto --- */}
          <div className="w-full xl:w-1/2 flex flex-col items-center xl:items-start text-center xl:text-left">
            <h2 className="text-3xl md:text-4xl font-RoxboroughCFBold text-petroleo mb-4">
              Joias com <span className="text-douradoFosco">Significado</span>
            </h2>
            <p className="text-base md:text-lg font-MontserratRegular text-petroleo/90 mb-6 leading-relaxed max-w-prose">
              Cada peça é criada para você, com cuidado e atenção aos detalhes. Transformamos memórias e desejos em joias únicas que contam a sua história, unindo a tradição do artesanato com um design moderno e atemporal.
            </p>
            <button
              onClick={handleNavigate}
              className="px-8 py-3 bg-petroleo text-brancoPerola font-MontserratRegular font-semibold rounded-lg hover:bg-douradoFosco/90 transition-colors duration-200 shadow-sm hover:shadow-md"
            >
              Conheça o Processo
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}