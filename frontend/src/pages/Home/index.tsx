// Importando os componentes da UI que criamos
import Header from "../../components/ui/Header";
import Footer from "../../components/ui/Footer";
import PreFooter from "../../components/ui/PreFooter";
import EventosHome from "../../components/ui/EventosHome";
import CategoriasHome from "../../components/ui/CategoriasHome";
import BlocoThreeImages from "../../components/ui/BlocoThreeImages";
import Cookies from "../../components/ui/Cookies"; 
import WhatsApp from "../../components/ui/WhatsApp";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-brancoPerola">
      {/* O Header agora gerencia a versão compacta e a visibilidade sozinho */}
      <Header />
      
      <main className="flex-grow">
        {/* Banner de Eventos (antigo HeroCarousel) */}
        <EventosHome />

        {/* Título Principal */}
        <section className="pt-8 pb-4 text-center">
          <h1 className="font-BodoniMT text-petroleo text-[clamp(2.5rem,7vw,5.5rem)] leading-tight">
            SUA NOVA <span className="text-douradoFosco">JOIA</span>
          </h1>
        </section>

        {/* Carrossel de Categorias */}
        <CategoriasHome />
        
        {/* Seção de 3 Imagens com Texto */}
        <BlocoThreeImages />
      </main>

      {/* Componentes Flutuantes e de Rodapé */}
      <WhatsApp message="Olá! Vi seu site e gostaria de mais informações." />
      <Cookies />
      <PreFooter />
      <Footer />
    </div>
  );
}