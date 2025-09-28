import Header from "../../../components/ui/Header";
import PreFooter from "../../../components/ui/PreFooter";
import Footer from "../../../components/ui/Footer";
import WhatsApp from "../../../components/ui/WhatsApp";
import Cookies from "../../../components/ui/Cookies";

export default function SobreNosPage() {
  return (
    <>
      <title>Sobre Nós - Rô Alves Joalheria</title>
      <meta name="description" content="Conheça a história e a missão da Rô Alves Joalheria. Um ateliê de significados que transforma memórias em joias artesanais e duradouras." />
      <meta property="og:title" content="Sobre Nós - Rô Alves Joalheria" />
      <meta property="og:description" content="Toda joia tem uma história — nós também temos uma. Conheça nosso propósito de criar joias com afeto e identidade." />

      <div className="bg-brancoPerola text-petroleo">
        <Header />
        
        <main className="container mx-auto px-4 py-12">
          {/* Título Principal */}
          <section className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-BodoniMT mb-3">
              Sobre <span className="text-douradoFosco">Nós</span>
            </h1>
            <p className="font-MontserratRegular text-petroleo/80 max-w-2xl mx-auto">
              Toda joia tem uma história — nós também temos uma.
            </p>
          </section>

          {/* Seção 1: Missão */}
          <section id="missao" className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 mb-16">
            <div className="w-full lg:w-1/2">
              <img
                src="/sobre-nos-img-1.webp" 
                alt="Joia de prata artesanal"
                className="w-full h-[450px] object-cover rounded-lg shadow-md"
              />
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl font-BodoniMT text-petroleo mb-4">Nossa Missão</h2>
              <p className="font-MontserratRegular leading-relaxed text-justify text-lg">
                Nossa história nasceu de um sonho antigo: transformar a paixão por joias artesanais em um espaço onde cada criação carrega memórias, afetos e
                identidade. Depois de anos de dedicação ao ofício, percebemos que o que realmente dá valor a uma joia não é apenas o material, mas a história que ela tem a contar. 
              </p>
              <p className="font-MontserratRegular leading-relaxed text-justify text-lg">
                Trabalhamos com produção autoral e artesanal, em pequena escala, porque acreditamos que o verdadeiro luxo está na singularidade. Cada peça é criada com cuidado, unindo tradição e modernidade, para refletir a essência de quem a recebe. Aqui, não existem coleções padronizadas: cada detalhe pode ser adaptado para traduzir sentimentos únicos.
              </p>
            </div>
          </section>

          {/* Seção 2: História */}
          <section id="historia" className="flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-12">
            <div className="w-full lg:w-1/2">
              <img
                src="/sobre-nos-img-2.webp"
                alt="Mãos de um artesão trabalhando em uma joia"
                className="w-full h-[450px] object-cover rounded-lg shadow-md"
              />
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl font-BodoniMT text-petroleo mb-4">Nossa História</h2>
              <p className="font-MontserratRegular leading-relaxed text-justify text-lg">
                Nosso propósito é criar joias que vão além da estética. São símbolos de conquistas, celebrações, memórias familiares e momentos inesquecíveis. Queremos que cada cliente se veja em sua joia, que encontre nela uma extensão de sua própria história.
              </p>
              <p className="font-MontserratRegular leading-relaxed text-justify text-lg">
                Mais do que uma marca, somos um ateliê de significados. Um espaço onde o brilho do ouro e da prata se mistura com a beleza das lembranças, transformando emoções em peças que duram para sempre. Porque acreditamos que cada vida merece ser celebrada — e cada história, eternizada.
              </p>
            </div>
          </section>
        </main>

        <WhatsApp message="Olá! Gostaria de saber mais sobre a loja." />
        <Cookies />
        <PreFooter />
        <Footer />
      </div>
    </>
  );
}