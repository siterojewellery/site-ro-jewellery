import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useApi } from "../../../hooks/UseApi";
import { getProdutoById, getProdutosRelacionados } from "../../../services/ProdutoService";
import { ProdutoDetail, ProdutoListItem } from "../../../services/interfaces/apiInterfaces";
import { slugify } from "../../../utils/slugify";

// Components
import Header from "../../../components/ui/Header";
import Footer from "../../../components/ui/Footer";
import PreFooter from "../../../components/ui/PreFooter";
import WhatsApp from "../../../components/ui/WhatsApp";
import Cookies from "../../../components/ui/Cookies";
import ProdutosRelacionados from "../../../components/ui/ProdutosRelacionados";
import ImagePreviewModal from "../../../components/ui/ImagePreviewModal";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";
import { Minus, Plus, ShoppingCart, ChevronDown } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";

// Hook customizado para chamadas de API dependentes
function useDependentApi<T>(apiFunc: (id: string) => Promise<{ data: T }>, id?: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Só executa a chamada se o ID existir
    if (id) {
      setLoading(true);
      apiFunc(id)
        .then(response => setData(response.data))
        .finally(() => setLoading(false));
    }
  }, [id, apiFunc]);

  return { data, loading };
}

export default function ProdutoPage() {
  const { id } = useParams<{ id: string }>();
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);
  const [quantidade, setQuantidade] = useState(1);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewImageUrl, setPreviewImageUrl] = useState('');
  const [selectedTamanho, setSelectedTamanho] = useState<string | null>(null);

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
  if (error || !produto) { return <div className="min-h-screen flex justify-center items-center bg-brancoPerola"><p>Produto não encontrado.</p></div>; }

  const precoNum = parseFloat(produto.preco);
  const precoFormatado = !isNaN(precoNum) ? `R$ ${precoNum.toFixed(2).replace('.', ',')}` : 'Preço a consultar';
  
  const categoriaPrincipal = produto.categorias?.[0];

  return (
    <>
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
                modules={[Navigation, Thumbs]}
                thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                navigation
                className="w-full aspect-[5/3] rounded-lg overflow-hidden border border-petroleo/10 mb-4 cursor-pointer"
              >
                {produto.imagens.map((img, index) => (
                  <SwiperSlide key={index} onClick={() => handleImageClick(img.imagem)}>
                    <img src={img.imagem} alt={`${produto.nome} - imagem ${index + 1}`} className="w-full h-full object-cover" />
                  </SwiperSlide>
                ))}
              </Swiper>
              
              <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={12}
                slidesPerView={3}
                watchSlidesProgress={true}
                modules={[Thumbs]}
                className="produto-images-thumb w-full aspect-[3/2] h-24 md:h-32"
              >
                {produto.imagens.map((img, index) => (
                  <SwiperSlide key={index} className="cursor-pointer rounded-md overflow-hidden opacity-60 transition-all border-2 border-transparent">
                    <img src={img.imagem} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                  </SwiperSlide>
                ))}
              </Swiper>

              <div className="mt-8">
                  <h3 className="font-BodoniMT text-3xl border-b border-petroleo/90 text-petroleo">Descrição</h3>
                  <div className="prose prose-sm max-w-none text-petroleo/90" dangerouslySetInnerHTML={{ __html: produto.descricao }} />
              </div>
            </div>

            <div className="font-MontserratRegular flex flex-col">
              <h1 className="font-BodoniMT text-4xl md:text-5xl text-petroleo">{produto.nome}</h1>
              <p className="font-Montserrat text-4xl text-douradoFosco font-bold my-4">{precoFormatado}</p>
              
              {/* --- NOVO SELETOR DE TAMANHO (DROPDOWN) --- */}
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
                  <button onClick={() => setQuantidade(q => Math.max(1, q - 1))} className="p-3"><Minus size={16} /></button>
                  <span className="px-4 font-semibold text-lg">{quantidade}</span>
                  <button onClick={() => setQuantidade(q => q + 1)} className="p-3"><Plus size={16} /></button>
                </div>
                <button className="w-full py-3 bg-petroleo text-brancoPerola font-bold rounded-lg hover:bg-douradoFosco transition-colors flex items-center justify-center gap-2">
                  <ShoppingCart size={20} />
                  Adicionar ao Carrinho
                </button>
              </div>

              <div className="mt-auto pt-6">
                <h3 className="font-BodoniMT text-3xl mb-2">Calcular Frete</h3>
                <div className="flex gap-2">
                  <input type="text" placeholder="Digite seu CEP" className="flex-grow border border-petroleo/30 rounded-md px-3 py-2 focus:ring-1 focus:ring-douradoFosco" />
                  <button className="px-4 bg-petroleo/90 text-brancoPerola rounded-md hover:bg-douradoFosco">OK</button>
                </div>
              </div>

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
        
        {/* **CORREÇÃO FINAL**: Renderiza apenas quando não estiver carregando e houver dados */}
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
    </>
  );
}