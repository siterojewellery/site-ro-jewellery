import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Header from '../../../components/ui/Header';
import Footer from '../../../components/ui/Footer';
import PreFooter from '../../../components/ui/PreFooter';

interface StatusPagamentoLayoutProps {
  titulo: string;
  subtitulo: string;
  corTitulo: string; // Ex: 'text-green-600', 'text-red-600', 'text-douradoFosco'
  icone?: ReactNode; // Ícone opcional
}

export default function StatusPagamentoLayout({ titulo, subtitulo, corTitulo, icone }: StatusPagamentoLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-brancoPerola">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center text-center px-4 py-8">
        {icone && <div className={`mb-4 ${corTitulo}`}>{icone}</div>}
        <h1 className={`font-BodoniMT text-5xl md:text-6xl font-bold leading-none ${corTitulo}`}>
          {titulo}
        </h1>
        <p className="mt-4 max-w-lg text-petroleo/80">
          {subtitulo}
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-petroleo text-brancoPerola font-semibold rounded-lg hover:bg-douradoFosco hover:text-petroleo transition-colors"
        >
          <Home size={20} />
          Voltar para a Home
        </Link>
      </main>
      <PreFooter />
      <Footer />
    </div>
  );
}