// frontend/src/pages/compra/Joias/index.tsx
import { useState, useMemo } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useApi } from "../../../hooks/UseApi";
import { getProdutos } from "../../../services/ProdutoService";
import { getCategorias } from "../../../services/CategoriaService";
import { ProdutoListItem, Categoria } from "../../../services/interfaces/apiInterfaces";
import Header from "../../../components/ui/Header";
import Footer from "../../../components/ui/Footer";
import PreFooter from "../../../components/ui/PreFooter";
import WhatsApp from "../../../components/ui/WhatsApp";
import Cookies from "../../../components/ui/Cookies";
import Filtros from "../../../components/ui/Filtros";
import FiltroProdutos from "../../../components/ui/FiltroProdutos";

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const PLACEHOLDER = '/placeholder.svg';

function normalizeImageUrl(url: string | null) {
  if (!url) return PLACEHOLDER;
  if (API_BASE.startsWith('http')) {
    try { return new URL(url, API_BASE).toString(); }
    catch (e) { return url; }
  }
  return url;
}

const norm = (s: string | undefined) => (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function JoiasPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const { data: produtos, loading: loadingProdutos, error: errorProdutos } = useApi<ProdutoListItem[]>(getProdutos);
  const { data: categorias, loading: loadingCategorias, error: errorCategorias } = useApi<Categoria[]>(getCategorias);

  const loading = loadingProdutos || loadingCategorias;
  const error = errorProdutos || errorCategorias;

  const params = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const categoriaQuery = params.get("categoriaId") || "todos";
  const termoBuscaQuery = params.get("q") || "";

  const [visibleCount, setVisibleCount] = useState(9);
  const [openFiltro, setOpenFiltro] = useState(false);
  const [precoMin, setPrecoMin] = useState("");
  const [precoMax, setPrecoMax] = useState("");

  const produtosFiltrados = useMemo(() => {
    if (!produtos) return [];

    const termoBuscaNormalizado = norm(termoBuscaQuery);

    return produtos.filter(p => {
      if (!p) return false;

      const matchCategoria = categoriaQuery === "todos" || (p.categorias && p.categorias.some(cat => cat.id === categoriaQuery));
      if (!matchCategoria) return false;

      if (termoBuscaNormalizado) {
        const nomeNormalizado = norm(p.nome);
        const categoriasNormalizadas = (p.categorias || []).map(c => norm(c.nome_categoria)).join(' ');
        const matchBusca =
          nomeNormalizado.includes(termoBuscaNormalizado) ||
          categoriasNormalizadas.includes(termoBuscaNormalizado);
        if (!matchBusca) return false;
      }

      const precoProduto = p.preco;
      const matchPreco = (precoMin === '' || isNaN(parseFloat(precoMin)) || precoProduto >= parseFloat(precoMin)) && (precoMax === '' || isNaN(parseFloat(precoMax)) || precoProduto <= parseFloat(precoMax));
      if (!matchPreco) return false;

      return true;
    });
  }, [produtos, categoriaQuery, termoBuscaQuery, precoMin, precoMax]);

  const mudarFiltroCategoria = (id: string) => {
    if (id === 'todos') {
      navigate("/joias");
    } else {
      const newParams = new URLSearchParams(location.search);
      newParams.set('categoriaId', id);
      navigate(`/joias?${newParams.toString()}`);
    }
    setVisibleCount(9);
  };

  const aplicarFiltrosAvancados = (payload: { precoMin?: string, precoMax?: string } = {}) => {
    setPrecoMin(payload.precoMin || "");
    setPrecoMax(payload.precoMax || "");
    setVisibleCount(9);
  };

  if (loading) { return <div className="min-h-screen flex justify-center items-center bg-brancoPerola"><p className="text-xl font-BodoniMT">Carregando joias...</p></div>; }
  if (error) { return <div className="min-h-screen flex justify-center items-center bg-brancoPerola"><p className="text-xl text-red-600 font-BodoniMT">Não foi possível carregar os dados. Tente novamente mais tarde.</p></div>; }

  return (
    <div className="min-h-screen flex flex-col bg-brancoPerola">
      <Header />
      <main className="flex-grow bg-brancoPerola py-12 px-6">
        <div className="max-w-6xl mx-auto mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <h1 className="text-[230%] font-BodoniMT text-petroleo">Joias</h1>
            <div className="-mx-6 px-6 sm:mx-0 sm:flex sm:items-center sm:gap-2">
              <Filtros
                categorias={categorias || []}
                categoriaAtiva={categoriaQuery}
                onFiltroClick={mudarFiltroCategoria}
              />
              <button
                onClick={() => setOpenFiltro(true)}
                className="hidden sm:inline-flex shrink-0 snap-start px-4 py-2 text-[95%] font-MontserratRegular rounded-lg bg-brancoPerola text-petroleo hover:bg-douradoFosco hover:text-white hover:shadow-lg hover:scale-105 border border-gray-300"
              >
                Filtrar
              </button>
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center mb-6 max-w-6xl mx-auto">
          <p className="font-BodoniMT text-petroleo text-[140%]">
            {termoBuscaQuery ? `Resultados para "${termoBuscaQuery}": ` : ''}
            {produtosFiltrados.length} produtos encontrados
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {produtosFiltrados.slice(0, visibleCount).map((produto) => (
            <Link key={produto.id} to={`/produto/${produto.id}`} className="bg-brancoPerola font-MontserratRegular overflow-hidden transform transition-all duration-300 rounded-md hover:rounded-xl hover:scale-105 hover:shadow-xl border border-transparent hover:border-douradoFosco">
              <div className="w-full aspect-square sm:aspect-[4/3] md:h-64 overflow-hidden bg-[#f1efe9]">
                <img src={normalizeImageUrl(produto.primeira_imagem)} alt={produto.nome} className="w-full h-full object-cover" loading="lazy" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = PLACEHOLDER; }} />
              </div>
              <div className="p-3 sm:p-4 text-left">
                <h2 className="text-[0.95rem] sm:text-lg font-semibold line-clamp-2">{produto.nome}</h2>
                <p className="text-gray-600 mt-1 sm:mt-2 text-[0.9rem]">
                  {typeof produto.preco === 'number' ? `R$ ${produto.preco.toFixed(2).replace('.', ',')}` : 'Preço indisponível'}
                </p>
              </div>
            </Link>
          ))}
        </div>
        {visibleCount < produtosFiltrados.length && (
          <div className="flex justify-center mt-6">
            <button onClick={() => setVisibleCount(prev => prev + 9)} className="px-6 py-2 bg-petroleo text-brancoPerola font-MontserratRegular rounded hover:bg-[#25384d] transition">
              Exibir mais
            </button>
          </div>
        )}
      </main>
      <FiltroProdutos
        open={openFiltro}
        onClose={() => setOpenFiltro(false)}
        onApply={aplicarFiltrosAvancados}
        onResetAll={() => navigate("/joias")}
        initial={{ precoMin, precoMax }}
      />
      <WhatsApp position={openFiltro ? "left" : "right"} />
      <Cookies />
      <PreFooter />
      <Footer />
    </div>
  );
}