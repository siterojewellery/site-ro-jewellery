import { useState, useMemo, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useApi } from "../../../hooks/UseApi";
import { getProdutos } from "../../../services/ProdutoService";
import { getCategorias, getTopCategorias } from "../../../services/CategoriaService";
import { ProdutoListItem, Categoria } from "../../../services/interfaces/apiInterfaces";
import { slugify } from "../../../utils/slugify";

import Header from "../../../components/ui/Header";
import Footer from "../../../components/ui/Footer";
import PreFooter from "../../../components/ui/PreFooter";
import WhatsApp from "../../../components/ui/WhatsApp";
import Cookies from "../../../components/ui/Cookies";
import Filtros from "../../../components/ui/Filtros";
import FiltroProdutos from "../../../components/ui/FiltroProdutos";

import HTTPToHTTTS from "../../../utils/https";

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const PLACEHOLDER = '/placeholder.svg';

function normalizeImageUrl(url: string | null) {
  if (!url) return PLACEHOLDER;
  try { return new URL(url, API_BASE).toString(); } 
  catch (e) { return url; }
}

export default function JoiasPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1080); // Usando 1080px como ponto de quebra

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1080);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { data: produtos, loading: loadingProdutos, error: errorProdutos } = useApi<ProdutoListItem[]>(getProdutos, {});
  const { data: categorias, loading: loadingCategorias } = useApi<Categoria[]>(getCategorias);
  const { data: topCategorias, loading: loadingTopCategorias } = useApi<Categoria[]>(getTopCategorias, 5);

  const loading = loadingProdutos || loadingCategorias || loadingTopCategorias;
  const error = errorProdutos;

  const params = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const categoriaSlugQuery = params.get("categoria") || "todos";
  const termoBuscaQuery = params.get("q") || "";

  const [visibleCount, setVisibleCount] = useState(9);
  const [openFiltro, setOpenFiltro] = useState(false);
  const [precoMin, setPrecoMin] = useState("");
  const [precoMax, setPrecoMax] = useState("");

  const activeCategoria = useMemo(() => {
    if (categoriaSlugQuery === "todos" || !categorias) {
      return null;
    }
    return categorias.find(c => slugify(c.nome_categoria) === categoriaSlugQuery);
  }, [categorias, categoriaSlugQuery]);


  const produtosFiltrados = useMemo(() => {
    if (!produtos) return [];
    return produtos.filter(p => {
      const matchCategoria = !activeCategoria || (p.categorias && p.categorias.some(cat => cat.id === activeCategoria.id));
      if (!matchCategoria) return false;
      
      if (termoBuscaQuery) {
        const termo = termoBuscaQuery.toLowerCase();
        const nomeMatch = p.nome.toLowerCase().includes(termo);
        const catMatch = p.categorias.some(c => c.nome_categoria.toLowerCase().includes(termo));
        if (!nomeMatch && !catMatch) return false;
      }
      
      const precoProduto = parseFloat(p.preco);
      if (isNaN(precoProduto)) return true;
      const pMin = parseFloat(precoMin);
      const pMax = parseFloat(precoMax);
      const matchPreco = (isNaN(pMin) || precoProduto >= pMin) && (isNaN(pMax) || precoProduto <= pMax);
      if (!matchPreco) return false;

      return true;
    });
  }, [produtos, activeCategoria, termoBuscaQuery, precoMin, precoMax]);

  const mudarFiltroCategoria = (slug: string) => {
    if (slug === 'todos') {
      navigate("/joias");
    } else {
      const newParams = new URLSearchParams();
      if (termoBuscaQuery) {
        newParams.set('q', termoBuscaQuery);
      }
      newParams.set('categoria', slug);
      navigate(`/joias?${newParams.toString()}`);
    }
    setVisibleCount(9);
  };

  const aplicarFiltrosAvancados = (payload: { precoMin?: string, precoMax?: string, categoriaId?: string }) => {
    setPrecoMin(payload.precoMin || "");
    setPrecoMax(payload.precoMax || "");
    setVisibleCount(9);

    if (payload.categoriaId) {
        const categoriaSelecionada = categorias?.find(c => c.id === payload.categoriaId);
        if (categoriaSelecionada) {
            mudarFiltroCategoria(slugify(categoriaSelecionada.nome_categoria));
        }
    }
  };
  
  const categoriasParaExibir = useMemo(() => {
    if (!topCategorias) return [];

    if (isMobile) {
      // Lógica para mobile: mostrar no máximo 2 categorias
      const mobileList: Categoria[] = [];
      const primeiraCategoria = topCategorias[0];
      
      if (primeiraCategoria) {
        mobileList.push(primeiraCategoria);
      }

      const ativaNaoEhAPrimeira = activeCategoria && activeCategoria.id !== primeiraCategoria?.id;

      if (ativaNaoEhAPrimeira) {
        // Se a categoria ativa não for a primeira, adiciona ela como segunda
        mobileList.push(activeCategoria);
      } else {
        // Se não houver ativa, ou se a ativa for a primeira, adiciona a segunda da lista
        const segundaCategoria = topCategorias[1];
        if (segundaCategoria) {
          mobileList.push(segundaCategoria);
        }
      }
      return mobileList;
    }

    // Lógica para desktop: mostrar a lista completa (com a ativa, se não estiver no top 5)
    const isAtivaNoTop = activeCategoria && topCategorias.some(c => c.id === activeCategoria.id);
    if (activeCategoria && !isAtivaNoTop) {
      const desktopList = [...topCategorias];
      desktopList[desktopList.length - 1] = activeCategoria;
      return desktopList;
    }
    return topCategorias;
  }, [isMobile, topCategorias, activeCategoria]);

  // Lógica para gerar o título e a descrição dinamicamente
  const pageTitle = useMemo(() => {
    if (termoBuscaQuery) {
      return `Busca por "${termoBuscaQuery}" - Rô Alves Joalheria`;
    }
    if (activeCategoria) {
      return `${activeCategoria.nome_plural} - Rô Alves Joalheria`;
    }
    return "Nossas Joias - Rô Alves Joalheria";
  }, [termoBuscaQuery, activeCategoria]);

  const pageDescription = useMemo(() => {
    if (termoBuscaQuery) {
      return `Veja os resultados da busca por "${termoBuscaQuery}" em nossa coleção de joias artesanais.`;
    }
    if (activeCategoria) {
      return `Explore nossa coleção de ${activeCategoria.nome_plural.toLowerCase()}. Peças únicas e artesanais, feitas com afeto para contar sua história.`;
    }
    return "Explore nossa coleção completa de joias artesanais. Encontre anéis, colares e pingentes únicos, feitos em prata e ouro para eternizar momentos.";
  }, [termoBuscaQuery, activeCategoria]);

  if (loading) { return <div className="min-h-screen flex justify-center items-center bg-brancoPerola"><p className="text-xl font-BodoniMT">Carregando joias...</p></div>; }
  if (error) { return <div className="min-h-screen flex justify-center items-center bg-brancoPerola"><p className="text-xl text-red-600 font-BodoniMT">Não foi possível carregar os dados. Tente novamente mais tarde.</p></div>; }

  return (
    <>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <div className="min-h-screen flex flex-col bg-brancoPerola">
        <Header />
        <main className="flex-grow bg-brancoPerola py-12 px-6">
          <div className="max-w-6xl mx-auto mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <h1 className="text-[230%] font-BodoniMT text-petroleo">Joias</h1>
              <div className="-mx-6 px-6 sm:mx-0 sm:flex sm:items-center sm:gap-2">
                <Filtros
                  categorias={categoriasParaExibir}
                  categoriaAtivaSlug={categoriaSlugQuery}
                  onFiltroClick={mudarFiltroCategoria}
                />
                <button
                  onClick={() => setOpenFiltro(true)}
                  className="inline-flex shrink-0 snap-start px-4 py-2 text-[95%] font-MontserratRegular rounded-lg bg-brancoPerola text-petroleo hover:bg-douradoFosco hover:text-white hover:shadow-lg hover:scale-105 border border-gray-300 transition-all"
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
            {produtosFiltrados.slice(0, visibleCount).map((produto) => {
              const precoNum = parseFloat(produto.preco);
              const precoFormatado = !isNaN(precoNum) ? `R$ ${precoNum.toFixed(2).replace('.', ',')}` : 'Preço a consultar';
              return (
                <Link key={produto.id} to={`/produto/${produto.id}`} className="bg-brancoPerola font-MontserratRegular overflow-hidden transform transition-all duration-300 rounded-md hover:rounded-xl hover:scale-105 hover:shadow-xl border border-transparent hover:border-douradoFosco">
                  <div className="w-full aspect-square sm:aspect-[4/3] md:h-64 overflow-hidden bg-[#f1efe9]">
                    <img src={HTTPToHTTTS(normalizeImageUrl(produto.primeiro_thumbnail || produto.primeira_imagem))} alt={produto.nome} className="w-full h-full object-cover" loading="lazy" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = PLACEHOLDER; }} />
                  </div>
                  <div className="p-3 sm:p-4 text-left">
                    <h2 className="text-[0.95rem] sm:text-lg font-semibold line-clamp-2">{produto.nome}</h2>
                    <p className="text-gray-600 mt-1 sm:mt-2 text-[0.9rem]">{precoFormatado}</p>
                  </div>
                </Link>
              )
            })}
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
          categorias={categorias || []}
          categoriaInicialId={activeCategoria?.id}
          initial={{ precoMin, precoMax }}
        />
        <WhatsApp message="Olá! Gostaria de saber mais sobre as joias." position={openFiltro ? "left" : "right"} />
        <Cookies />
        <PreFooter />
        <Footer />
      </div>
    </>
  );
}