import { Link } from 'react-router-dom';
import { Home, ShieldAlert } from 'lucide-react';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';

export default function PaginaAcessoNegado() {
  return (
    <>
      <title>Acesso Negado - Rô Alves Joalheria</title>
      <meta name="robots" content="noindex, nofollow" />
      <div className="flex flex-col min-h-screen bg-brancoPerola">
        <Header />
        <main className="flex-grow flex flex-col items-center justify-center text-center px-4">
          <ShieldAlert size={64} className="text-douradoFosco mb-4" />
          <h1 className="font-BodoniMT text-5xl md:text-6xl font-bold text-petroleo">
            Acesso Negado
          </h1>
          <p className="mt-4 max-w-md text-petroleo/80">
            Você não tem permissão para acessar esta página ou precisa completar um passo anterior no checkout.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-petroleo text-brancoPerola font-semibold rounded-lg hover:bg-douradoFosco/90 transition-colors"
          >
            <Home size={20} />
            Voltar para a Home
          </Link>
        </main>
        <Footer />
      </div>
    </>
  );
}