import { Link } from 'react-router-dom';
import { Home } from 'lucide-react'; 

import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import PreFooter from '../../components/ui/PreFooter';

export default function PaginaNaoEncontradaPage() {
  return (
    <>
      <title>Página Não Encontrada - Rô Alves Joalheria</title>
      <meta name="robots" content="noindex, nofollow" />
      <div className="flex flex-col min-h-screen bg-brancoPerola">
        <Header />
        <main className="flex-grow flex flex-col items-center justify-center text-center px-4">
          <h1 className="font-BodoniMT text-8xl md:text-[12rem] lg:text-[15rem] font-bold text-douradoFosco leading-none">
            404
          </h1>
          <h2 className="mt-4 font-RoxboroughCF text-3xl md:text-4xl text-petroleo">
            Página não encontrada
          </h2>
          <p className="mt-4 max-w-md text-petroleo/80">
            A página que você está procurando pode ter sido removida ou o endereço digitado está incorreto.
          </p>
          <Link
            to="/"
            className="mt-8 mb-4 inline-flex items-center gap-2 px-6 py-3 bg-petroleo text-brancoPerola font-semibold rounded-lg hover:bg-douradoFosco/90 transition-colors"
          >
            <Home size={20} />
            Voltar para a Home
          </Link>
        </main>
        <PreFooter />
        <Footer />
      </div>
    </>
  );
}