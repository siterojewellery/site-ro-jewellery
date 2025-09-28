import { useNavigate } from "react-router-dom";
import Header from "../../../components/ui/Header"
import PreFooter from "../../../components/ui/PreFooter";
import Footer from "../../../components/ui/Footer";
import WhatsApp from "../../../components/ui/WhatsApp";
import Cookies from "../../../components/ui/Cookies";

export default function ParaVocePage() {
  const navigate = useNavigate();

  return (
    <>
      <title>Joias Personalizadas - Rô Alves Joalheria</title>
      <meta name="description" content="Transforme suas memórias e ideias em joias únicas. Conheça nosso processo de criação artesanal para peças personalizadas com significado." />
      <meta property="og:title" content="Joias Personalizadas - Crie a Sua na Rô Alves Joalheria" />
      <meta property="og:description" content="Sua história, eternizada da sua maneira. Veja como funciona nosso processo de criação de joias personalizadas." />

      <div className="bg-brancoPerola text-petroleo">
        <Header />
        
        <main className="container mx-auto px-4 py-12">
          {/* Título Principal */}
          <section className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-BodoniMT mb-3">
              Criadas Para <span className="text-douradoFosco">Você</span>
            </h1>
            <p className="font-MontserratRegular text-petroleo/80 max-w-2xl mx-auto">
              Sua história, eternizada da sua maneira. Cada joia tem uma história única.
            </p>
          </section>

          {/* Seção 1: Imagem à Esquerda, Texto à Direita */}
          <section id="descubra" className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 mb-16">
            <div className="w-full lg:w-1/2">
              <img
                src="/home-bloco-img-1.webp"
                alt="Anel de prata com design orgânico"
                className="w-full h-[450px] object-cover rounded-lg shadow-md"
              />
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl font-BodoniMT text-petroleo mb-4">O Ponto de Partida</h2>
              <p className="font-MontserratRegular leading-relaxed text-justify text-lg">
                Tudo começa com uma conversa. Você nos conta sua ideia, inspiração ou a memória que deseja eternizar. Pode ser uma data especial, um símbolo que te representa ou até mesmo uma rolha de vinho de um momento inesquecível. Nosso trabalho é ouvir e transformar seu desejo em um conceito único.
              </p>
              <p className="font-MontserratRegular leading-relaxed text-justify text-lg">
                Criamos peças que nascem do seu repertório: anéis, pingentes, filigranas e outras técnicas artesanais que respeitam sua história e seu estilo. Cada  detalhe é pensado para que a joia acompanhe a vida real — bonita, durável e com significado.
              </p>
            </div>
          </section>

          {/* Seção 2: Texto à Esquerda, Imagem à Direita */}
          <section id="como-funciona" className="flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-12">
            <div className="w-full lg:w-1/2">
              <img
                src="/home-bloco-img-2.webp"
                alt="Artesã trabalhando em um anel"
                className="w-full h-[450px] object-cover rounded-lg shadow-md"
              />
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl font-BodoniMT text-petroleo mb-4">Do Esboço à Realidade</h2>
              <p className="font-MontserratRegular leading-relaxed text-justify text-lg">
                Depois do alinhamento inicial, enviamos uma <strong>proposta</strong> com conceito, estimativa de investimento e <strong>prazo</strong>. Os ajustes são combinados por mensagem, de forma simples e transparente. Com tudo aprovado, confirmamos o pedido e você realiza o pagamento para dar início à produção.
              </p>
              <p className="font-MontserratRegular leading-relaxed text-justify text-lg">
                A peça é produzida artesanalmente, com acompanhamento por WhatsApp quando necessário. Antes do envio, fazemos o controle de qualidade. Sua joia segue embalada com cuidado e, se precisar, oferecemos orientações de uso, conservação e eventuais ajustes.
              </p>
            </div>
          </section>

          <section id="contato" className="text-center py-8">
            <h2 className="text-3xl sm:text-4xl font-BodoniMT text-petroleo mb-6">
              Vamos conversar?
            </h2>
            <button
              onClick={() => navigate("/contato")}
              className="px-8 py-3 bg-petroleo text-brancoPerola font-MontserratRegular font-semibold rounded-lg border-2 border-transparent hover:bg-douradoFosco transition-colors duration-200"
            >
              Entre em contato
            </button>
          </section>
        </main>

        <WhatsApp message="Olá! Tenho interesse em criar uma joia personalizada." />
        <Cookies />
        <PreFooter />
        <Footer />
      </div>
    </>
  );
}