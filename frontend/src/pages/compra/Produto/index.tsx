import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useApi } from "../../../hooks/UseApi";
import { getProdutoById, getProdutosRelacionados } from "../../../services/ProdutoService";
import { ProdutoDetail, ProdutoListItem } from "../../../services/interfaces/apiInterfaces";
import { slugify } from "../../../utils/slugify";
import { useCart } from "../../../context/CartContext"; 

// Components
import Header from "../../../components/ui/Header";
import Footer from "../../../components/ui/Footer";
import PreFooter from "../../../components/ui/PreFooter";
import WhatsApp from "../../../components/ui/WhatsApp";
import Cookies from "../../../components/ui/Cookies";
import ProdutosRelacionados from "../../../components/ui/ProdutosRelacionados";
import ImagePreviewModal from "../../../components/ui/ImagePreviewModal";
import CalculadoraFrete from "../../../components/ui/CalculadoraFrete";
import AlertDialog from "../../../components/ui/AlertDialog";
import PaginaNaoEncontradaPage from "../../PaginaNaoEncontrada";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperCore } from 'swiper/types'; // Importando o tipo
import { Navigation, Thumbs, Controller } from "swiper/modules";
import { Minus, Plus, ShoppingCart, ChevronDown } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";

import HTTPToHTTTS from "../../../utils/https";

// Hook customizado para chamadas de API dependentes
function useDependentApi<T>(apiFunc: (id: string) => Promise<{ data: T }>, id?: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      setLoading(true);
      apiFunc(id)
        .then(response => setData(response.data))
        .catch(() => setData(null))
        .finally(() => setLoading(false));
    }
  }, [id, apiFunc]);

  return { data, loading };
}

export default function ProdutoPage() {
  const { id } = useParams<{ id: string }>();
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperCore | null>(null);
  const [quantidade, setQuantidade] = useState(1);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewImageUrl, setPreviewImageUrl] = useState('');
  const [selectedTamanho, setSelectedTamanho] = useState<string | null>(null);
  const { addToCart } = useCart();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogInfo, setDialogInfo] = useState({ 
    title: '', 
    message: '', 
    type: 'info' as 'info' | 'success' | 'warning' 
  });
  const navigate = useNavigate();


  const { data: produto, loading, error } = useApi<ProdutoDetail>(getProdutoById, id);
  const { data: relacionados, loading: loadingRelacionados } = useDependentApi(getProdutosRelacionados, id);

  useEffect(() => {
    if (produto?.tamanhos && produto.tamanhos.length > 0 && !selectedTamanho) {
      setSelectedTamanho(produto.tamanhos[0].id);
    }
  }, [produto, selectedTamanho]);

  const handleImageClick = (imageUrl: string) => {
    setPreviewImageUrl(imageUrl);
    setIsPreviewOpen(true);
  };

  if (loading) { return <div className="min-h-screen flex justify-center items-center bg-brancoPerola"><p>Carregando joia...</p></div>; }
  if (error || !produto) { 
    return <PaginaNaoEncontradaPage />;
  }
  const precoNum = parseFloat(produto.preco);
  const precoFormatado = !isNaN(precoNum) ? `R$ ${precoNum.toFixed(2).replace('.', ',')}` : 'Preço a consultar';
  
  const categoriaPrincipal = produto.categorias?.[0];

  const handleAddToCart = () => {
    if (!selectedTamanho) {
      setDialogInfo({ title: "Atenção", message: "Por favor, selecione um tamanho.", type: 'warning' });
      setDialogOpen(true);
      return;
    }
    const tamanhoSelecionado = produto.tamanhos.find(t => t.id === selectedTamanho);
    if (tamanhoSelecionado) {
      const wasAdded = addToCart(produto, tamanhoSelecionado, quantidade);
      if (wasAdded) {
        setDialogInfo({ title: "Sucesso!", message: `${produto.nome} foi adicionado ao carrinho.`, type: 'success' });
        setDialogOpen(true);
      }
    }
  };

  const handleBuyNow = () => {
    if (!selectedTamanho) {
      setDialogInfo({ title: "Atenção", message: "Por favor, selecione um tamanho.", type: 'warning' });
      setDialogOpen(true);
      return;
    }
    const tamanhoSelecionado = produto.tamanhos.find(t => t.id === selectedTamanho);
    if (tamanhoSelecionado) {
      const wasAdded = addToCart(produto, tamanhoSelecionado, quantidade);
      navigate("/carrinho");
    }
  };

  return (
    <>
      <title>{`${produto.nome} - Rô Alves Joalheria`}</title>
      <meta name="description" content={produto.descricao.substring(0, 160)} />
      <meta property="og:title" content={`${produto.nome} - Rô Alves Joalheria`} />
      <meta property="og:description" content={produto.descricao.substring(0, 160)} />
      <meta property="og:image" content={produto.imagens[0]?.imagem} />
      <meta property="og:type" content="product" />

      <div className="bg-brancoPerola">
        <Header />
        <main className="container mx-auto px-4 pt-8">
          <nav className="text-sm font-MontserratRegular text-petroleo/80">
            <Link to="/" className="hover:underline">Home</Link> {' > '}
            <Link to="/joias" className="hover:underline">Joias</Link>
            {categoriaPrincipal && (
              <>
                {' > '}
                <Link to={`/joias?categoria=${slugify(categoriaPrincipal.nome_categoria)}`} className="hover:underline">
                  {categoriaPrincipal.nome_categoria}
                </Link>
              </>
            )}
            {' > '} <span className="font-semibold text-douradoFosco">{produto.nome}</span>
          </nav>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
            <div>
              <Swiper
                modules={[Navigation, Thumbs, Controller]}
                thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                navigation
                className="w-full aspect-[5/3] rounded-lg overflow-hidden border border-petroleo/10 mb-4 cursor-pointer"
                onSlideChange={(swiper) => {
                  if (thumbsSwiper && !thumbsSwiper.destroyed) {
                    thumbsSwiper.slideTo(swiper.activeIndex);
                  }
                }}
              >
                {produto.imagens.map((img, index) => (
                  <SwiperSlide key={index} onClick={() => handleImageClick(img.imagem)}>
                    <img src={HTTPToHTTTS(img.imagem)} alt={`${produto.nome} - imagem ${index + 1}`} className="w-full h-full object-cover" />
                  </SwiperSlide>
                ))}
              </Swiper>
              
              <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={12}
                slidesPerView={3}
                watchSlidesProgress={true}
                modules={[Thumbs, Navigation]}
                className="produto-images-thumb w-full h-24 md:h-32"
                centeredSlides={true}
                slideToClickedSlide={true}
              >
                {produto.imagens.map((img, index) => (
                  <SwiperSlide key={index} className="cursor-pointer rounded-md overflow-hidden opacity-60 transition-all border-2 border-transparent">
                    <img src={HTTPToHTTTS(img.imagem)} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                  </SwiperSlide>
                ))}
              </Swiper>

            </div>

            <div className="font-MontserratRegular flex flex-col">
              <h1 className="font-BodoniMT text-4xl md:text-5xl text-petroleo">{produto.nome}</h1>
              <div className="mt-4 prose prose-sm max-w-none text-petroleo/90" dangerouslySetInnerHTML={{ __html: produto.descricao }} />
              <p className="font-Montserrat text-4xl text-douradoFosco font-bold my-4">{precoFormatado}</p>
              
              {produto.tamanhos && produto.tamanhos.length > 0 && (
                <div className="mb-6">
                  <label htmlFor="tamanho-select" className="font-BodoniMT text-xl mb-3 text-petroleo block">Tamanho</label>
                  <div className="relative">
                    <select
                      id="tamanho-select"
                      value={selectedTamanho || ''}
                      onChange={(e) => setSelectedTamanho(e.target.value)}
                      className="w-full appearance-none bg-transparent border border-petroleo/50 rounded-md px-4 py-3 pr-10 cursor-pointer focus:ring-1 focus:ring-douradoFosco focus:border-douradoFosco"
                    >
                      {produto.tamanhos.map((tamanho) => (
                        <option key={tamanho.id} value={tamanho.id}>
                          {tamanho.tamanho.valor} 
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-petroleo">
                      <ChevronDown size={20} />
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-4 my-6">
                <div className="flex items-center border border-petroleo/50 rounded-md">
                  <button 
                    onClick={() => setQuantidade(q => Math.max(1, q - 1))} 
                    className="p-3 disabled:opacity-50"
                    disabled={quantidade <= 1}
                  >
                    <Minus size={16} />
                  </button>
                  
                  <span className="px-4 font-semibold text-lg select-none">{quantidade}</span>

                  <button 
                    onClick={() => setQuantidade(q => Math.min(produto.qtd_disponivel, q + 1))} 
                    className="p-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={quantidade >= produto.qtd_disponivel}
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <button 
                  onClick={handleAddToCart}
                  className="w-full py-3 bg-petroleo text-brancoPerola font-bold rounded-lg hover:bg-douradoFosco transition-colors flex items-center justify-center gap-2">
                  <ShoppingCart size={20} />
                  Adicionar ao Carrinho
                </button>
                <button 
                  onClick={handleBuyNow}
                  className="w-full py-3 bg-douradoFosco text-white font-bold rounded-lg hover:bg-petroleo transition-colors">
                  Comprar Agora
              </button>
              </div>

              {produto.qtd_disponivel > 0 && (
                <p className="text-sm text-petroleo/80 -mt-4 mb-4">
                  ({produto.qtd_disponivel} {produto.qtd_disponivel > 1 ? 'unidades disponíveis' : 'unidade disponível'})
                </p>
              )}

              <CalculadoraFrete produtoId={produto.id} quantidade={quantidade} />

              <div className="text-petroleo/90 space-y-4 py-6">
                <div>
                  <h3 className="font-BodoniMT text-3xl mb-2 text-petroleo">Propriedades</h3>
                  <ul className="list-disc list-inside text-petroleo/90 space-y-1">
                    {produto.detalhes.map((detalhe, i) => (
                      <li key={i}><strong>{detalhe.propriedade}:</strong> {detalhe.descricao}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </main>
        
        {!loadingRelacionados && relacionados && relacionados.length > 0 && (
          <ProdutosRelacionados produtos={relacionados} />
        )}

        <WhatsApp />
        <Cookies />
        <PreFooter />
        <Footer />
      </div>
      <ImagePreviewModal 
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        imageUrl={previewImageUrl}
      />
      <AlertDialog 
        isOpen={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title={dialogInfo.title}
        message={dialogInfo.message}
        type={dialogInfo.type}
      />
    </>
  );
}