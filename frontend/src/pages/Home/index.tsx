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
    <>
      <title>Rô Alves Joalheria - Joias Artesanais com Significado</title>
      <meta name="description" content="Descubra joias artesanais e personalizadas em prata e ouro. Anéis, colares e pingentes únicos que contam a sua história. Feito à mão com afeto." />
      <meta property="og:title" content="Rô Alves Joalheria - Joias Artesanais com Significado" />
      <meta property="og:description" content="Descubra joias artesanais e personalizadas em prata e ouro que contam a sua história." />

      <div className="flex flex-col min-h-screen bg-brancoPerola">
        <Header />
        
        <main className="flex-grow">
          <EventosHome />

          {/* Título Principal */}
          <section className="pt-8 pb-4 text-center">
            <h1 className="font-BodoniMT text-petroleo text-[clamp(2.5rem,7vw,5.5rem)] leading-tight">
              SUA NOVA <span className="text-douradoFosco">JOIA</span>
            </h1>
          </section>

          <CategoriasHome />
          <BlocoThreeImages />
        </main>

        <WhatsApp message="Olá! Vi seu site e gostaria de mais informações." />
        <Cookies />
        <PreFooter />
        <Footer />
      </div>
    </>
  );
}