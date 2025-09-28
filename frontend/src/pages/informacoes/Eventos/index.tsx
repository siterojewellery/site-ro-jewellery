import Header from "../../../components/ui/Header";
import PreFooter from "../../../components/ui/PreFooter";
import Footer from "../../../components/ui/Footer";
import WhatsApp from "../../../components/ui/WhatsApp";
import Cookies from "../../../components/ui/Cookies";

export default function EventosPage() {
  return (
    <>
      <title>Eventos - Rô Alves Joalheria</title>
      <meta name="description" content="Participe de nossos eventos e exposições. Uma oportunidade única para conhecer de perto a arte da joalheria artesanal e descobrir histórias em cada peça." />
      <meta property="og:title" content="Eventos - Rô Alves Joalheria" />
      <meta property="og:description" content="Onde a arte encontra as pessoas e as histórias ganham vida. Veja nossa agenda." />

      <div className="bg-brancoPerola text-petroleo">
        <Header />
        
        <main className="container mx-auto px-4 py-12">
          {/* Título Principal */}
          <section className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-BodoniMT mb-3">
              Eventos
            </h1>
            <p className="font-MontserratRegular text-petroleo/80 max-w-2xl mx-auto">
              Onde a arte encontra as pessoas e as histórias ganham vida.
            </p>
          </section>

          {/* Seção 1: Texto à Esquerda, Imagem à Direita */}
          <section className="flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-12 mb-16">
            <div className="w-full lg:w-1/2">
              <img
                src="/eventos-img-1.webp" 
                alt="Joias em exposição em um evento"
                className="w-full h-[450px] object-cover rounded-lg shadow-md"
              />
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl font-BodoniMT text-petroleo mb-4">Mais que Exposições, Conexões</h2>
              <p className="font-MontserratRegular leading-relaxed text-justify text-lg">
                Nossos eventos são pontos de encontro, onde a paixão pela joalheria artesanal nos une. É a oportunidade de ver de perto a delicadeza de cada peça, sentir a textura dos metais e entender a história por trás de cada design. Para nós, é a chance de ouvir você, entender seus desejos e compartilhar o processo criativo.
              </p>
              <p className="font-MontserratRegular leading-relaxed text-justify text-lg">
                Feiras, exposições e encontros coletivos nos permitem compartilhar a força do trabalho artesanal. São ocasiões em que celebramos a beleza do feito à mão, mostrando que cada detalhe é pensado com cuidado, sem pressa e sem fórmulas prontas. Em um mundo acelerado, nossos eventos são convites para desacelerar e valorizar o que é único.
              </p>
            </div>
          </section>

          {/* Seção 2: Imagem à Esquerda, Texto à Direita */}
          <section className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            <div className="w-full lg:w-1/2">
              <img
                src="/eventos-img-2.webp"
                alt="Pessoas interagindo em um evento da joalheria"
                className="w-full h-[450px] object-cover rounded-lg shadow-md"
              />
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl font-BodoniMT text-petroleo mb-4">Celebrando o Artesanal</h2>
              <p className="font-MontserratRegular leading-relaxed text-justify text-lg">
                Acreditamos que os eventos têm um papel de aproximação. É ali que clientes se tornam amigos, que ideias ganham forma e que o afeto encontra espaço para ser celebrado. São encontros que nos permitem crescer não apenas como marca, mas como parte de uma comunidade que valoriza o artesanal, o autoral e o verdadeiro.
              </p>
              <p className="font-MontserratRegular leading-relaxed text-justify text-lg">
                Porque, no fim, cada evento é uma celebração da vida. Uma oportunidade de transformar lembranças em joias, encontros em inspirações e instantes em eternidade. E é por isso que cada participação nossa carrega o mesmo propósito: emocionar, conectar e eternizar histórias.
              </p>
            </div>
          </section>
        </main>

        <WhatsApp message="Olá! Gostaria de saber mais sobre os eventos." />
        <Cookies />
        <PreFooter />
        <Footer />
      </div>
    </>
  );
}