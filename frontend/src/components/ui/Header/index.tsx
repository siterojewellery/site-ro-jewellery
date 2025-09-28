import { useState, useEffect, useCallback, KeyboardEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MapPin, Search, ShoppingCart, Menu, X } from "lucide-react";
import { SiInstagram } from '@icons-pack/react-simple-icons';

import CepModal from "./CepModal";
import { useApi } from "../../../hooks/UseApi";
import { getCategorias } from "../../../services/CategoriaService";
import { Categoria, Endereco } from "../../../services/interfaces/apiInterfaces";
import { EnderecoViaCepResult } from "../../../services/interfaces/enderecoCepInterfaces";
import { slugify } from "../../../utils/slugify"; // Importando nosso utilitário
import { useCart } from "../../../context/CartContext"; // Importar o hook do carrinho


const LS_CEP_KEY = "roalves_endereco_cep";

const normalize = (str: string) =>
  str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function Header() {
  const [query, setQuery] = useState("");
  const [isCepModalOpen, setIsCepModalOpen] = useState(false);
  const [endereco, setEndereco] = useState<Endereco | null>(null);
  const [isCompact, setIsCompact] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  
  const navigate = useNavigate();
  // Busca todas as categorias para a lógica de busca inteligente
  const { data: categorias } = useApi<Categoria[]>(getCategorias);

  const { getItemCount } = useCart();
  const itemCount = getItemCount();

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 150) {
        setIsCompact(true);
      } else if (currentScrollY < lastScrollY || currentScrollY <= 150) {
        setIsCompact(false);
        setIsMenuOpen(false);
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_CEP_KEY);
      if (saved) setEndereco(JSON.parse(saved));
    } catch (e) { console.error("Falha ao ler endereço", e); }
  }, []);

  const handleSaveEndereco = (enderecoDaApi: EnderecoViaCepResult) => {
    const novoEndereco: Endereco = { ...enderecoDaApi, numero: parseFloat(""), complemento: null };
    setEndereco(novoEndereco);
    try {
      localStorage.setItem(LS_CEP_KEY, JSON.stringify(novoEndereco));
    } catch (e) { console.error("Falha ao salvar endereço", e); }
  };
  
  // --- FUNÇÃO DE BUSCA ATUALIZADA ---
  const handleSearch = useCallback(() => {
    const term = query.trim();
    if (!term) return;

    const normalizedTerm = normalize(term);

    // Verifica se o termo de busca corresponde a uma categoria (singular ou plural)
    const categoriaEncontrada = categorias?.find(c => 
      normalize(c.nome_categoria) === normalizedTerm || 
      normalize(c.nome_plural) === normalizedTerm
    );

    if (categoriaEncontrada) {
      // Se encontrou, navega para a página da categoria
      navigate(`/joias?categoria=${slugify(categoriaEncontrada.nome_categoria)}`);
    } else {
      // Se não, faz uma busca por texto
      navigate(`/joias?q=${encodeURIComponent(term)}`);
    }

    setQuery("");
    setIsSearchVisible(false); // Esconde o campo de busca após pesquisar

  }, [query, categorias, navigate]);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") { e.preventDefault(); handleSearch(); }
  };
  
  const navLinks = [
    { href: "/joias", label: "Joias" },
    { href: "/para-voce", label: "Para Você" },
    { href: "/eventos", label: "Eventos" },
    { href: "/sobre-nos", label: "Sobre Nós" },
  ];

  return (
    <>
      <div className="h-[144px]" />

      {/* Header Principal */}
      <div className={`fixed top-0 left-0 right-0 z-20 transition-transform duration-300 ${isCompact ? '-translate-y-full' : 'translate-y-0'}`}>
        <header className="bg-brancoPerola text-petroleo">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid h-20 grid-cols-3 items-center">
              <div className="justify-self-start">
                <button onClick={() => setIsCepModalOpen(true)} className="flex items-center gap-2 text-sm underline hover:opacity-80 transition-opacity">
                  <MapPin className="h-4 w-4 flex-shrink-0" />
                  <span className="truncate hidden sm:inline">{endereco ? `Entregar em: ${endereco.cidade} - ${endereco.uf}` : "Informar meu CEP"}</span>
                </button>
              </div>
              <div className="justify-self-center">
                <Link to="/" aria-label="Página inicial"><img src="/logo-petroleo.svg" alt="RoAlves Jewellery" className="h-16 object-contain" /></Link>
              </div>
              <div className="justify-self-end flex items-center gap-3">
                 {isSearchVisible ? (
                  <div className="relative">
                    <input
                      type="search"
                      placeholder="Buscar..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyDown={onKeyDown}
                      onBlur={() => setIsSearchVisible(false)} // Esconde ao perder o foco
                      autoFocus
                      className="h-9 w-40 rounded-md border border-petroleo/30 px-3 text-sm focus:border-petroleo focus:ring-1 focus:ring-petroleo transition-all duration-300"
                    />
                  </div>
                  ) : (
                  <button onClick={() => setIsSearchVisible(true)} className="flex items-center gap-2 text-sm hover:opacity-80 transition-opacity">
                    <Search className="h-4 w-4" /><span className="hidden sm:inline">Buscar</span>
                  </button>
                  )}
                <Link to="/carrinho" aria-label="Abrir carrinho" className="grid place-items-center w-8 h-8 border border-petroleo rounded-full hover:bg-petroleo hover:text-white transition-colors">
                  <div className="relative">
                    <ShoppingCart size={18} />
                    {itemCount > 0 && (
                      <span className="absolute -top-2.5 -right-3 flex h-5 w-5 items-center justify-center rounded-full bg-douradoFosco text-xs font-bold text-white">
                        {itemCount}
                      </span>
                    )}
                  </div>
                </Link>
              </div>
            </div>
          </div>
          
          <nav className="border-t border-b border-petroleo/20">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
              {navLinks.map((link) => (
                <Link key={link.href} to={link.href} className="font-BodoniMT text-lg hover:opacity-75 transition-opacity">{link.label}</Link>
              ))}
              <a href="https://instagram.com/roalves_jewellery" target="_blank" rel="noreferrer" className="flex items-center gap-2 whitespace-nowrap hover:opacity-75">
                <span className="grid place-items-center w-7 h-7 bg-black text-white rounded-full"><SiInstagram size={16} /></span>
                <span className="font-MontserratRegular font-bold text-sm hidden lg:inline">roalves</span>
              </a>
            </div>
          </nav>
        </header>
      </div>
      
      {/* Header Compacto */}
      <div className={`fixed top-0 left-0 right-0 bg-brancoPerola backdrop-blur-sm z-40 shadow-md transition-all duration-300 ${isCompact ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}`}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-3 items-center h-16">
            <div className="justify-self-start flex items-center gap-4">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Abrir menu">
                {isMenuOpen ? <X className="text-petroleo" size={28} /> : <Menu className="text-petroleo" size={28} />}
              </button>
              <Link to="/" aria-label="Página inicial" className="hidden sm:block">
                <img src="/logo-petroleo.svg" alt="RoAlves Jewellery" className="h-9 object-contain" />
              </Link>
            </div>

            <div className="relative w-full mx-auto">
              <input
                type="search"
                placeholder="Encontre a sua joia"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                className="w-full h-9 pl-4 pr-10 rounded-full bg-champanheClaro border-none text-sm placeholder:text-petroleo/60 focus:ring-1 focus:ring-petroleo"
              />
              <button onClick={handleSearch} className="absolute right-3 top-1/2 -translate-y-1/2 text-petroleo hover:opacity-75">
                <Search size={20}/>
              </button>
            </div>

            <div className="justify-self-end">
              <Link to="/carrinho" aria-label="Abrir carrinho">
                <div className="relative">
                  <ShoppingCart size={24} className="text-petroleo"/>
                  {itemCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-douradoFosco text-xs font-bold text-white">
                      {itemCount}
                    </span>
                  )}
                </div>
              </Link>
            </div>
          </div>
        </div>
        
        <div className={`absolute top-full left-0 w-full bg-brancoPerola shadow-lg transition-all duration-300 ease-in-out border-b border-petroleo/20 ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
          <nav className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            {navLinks.map((link) => (
              <Link key={link.href} to={link.href} onClick={() => setIsMenuOpen(false)} className="font-BodoniMT text-lg text-petroleo hover:opacity-75">
                {link.label}
              </Link>
            ))}
            <a href="https://instagram.com/roalves_jewellery" target="_blank" rel="noreferrer" className="flex items-center gap-2 whitespace-nowrap hover:opacity-75" onClick={() => setIsMenuOpen(false)}>
              <span className="grid place-items-center w-7 h-7 bg-black text-white rounded-full"><SiInstagram size={16} /></span>
              <span className="font-MontserratRegular font-bold text-sm hidden lg:inline">roalves</span>
            </a>
          </nav>
        </div>
      </div>

      <CepModal isOpen={isCepModalOpen} onClose={() => setIsCepModalOpen(false)} onSaveEndereco={handleSaveEndereco} />
    </>
  );
}