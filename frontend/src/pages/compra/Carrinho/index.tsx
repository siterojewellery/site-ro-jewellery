import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../../context/CartContext";
import { useCheckout } from "../../../context/CheckoutContext";
import { CircleMinus, CirclePlus, ShoppingCart, Trash2 } from "lucide-react";

// Components
import Header from "../../../components/ui/Header";
import Footer from "../../../components/ui/Footer";
import PreFooter from "../../../components/ui/PreFooter";
import WhatsApp from "../../../components/ui/WhatsApp";
import Cookies from "../../../components/ui/Cookies";

import HTTPToHTTTS from "../../../utils/https";

const formatBRL = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function CarrinhoPage() {
  const { cartItems, updateQuantity, removeFromCart, clearCart, getCartTotal } = useCart();
  const { startCheckout } = useCheckout();
  const navigate = useNavigate();

  const handleCheckout = () => {
    startCheckout();
    navigate("/checkout/informacoes-de-entrega");
  };

  const isEmpty = cartItems.length === 0;

  return (
    <>
      <title>Meu Carrinho - Rô Alves Joalheria</title>
      <meta name="robots" content="noindex, nofollow" />
      <div className="min-h-screen flex flex-col bg-brancoPerola">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <h1 className="text-4xl md:text-5xl font-BodoniMT text-petroleo mb-8">Meu Carrinho</h1>
          
          {isEmpty ? (
            <div className="text-center py-16">
              <ShoppingCart size={48} className="mx-auto text-petroleo/50" />
              <p className="mt-4 text-lg text-petroleo/80">Seu carrinho está vazio.</p>
              <Link to="/joias" className="mt-4 inline-block text-douradoFosco font-bold hover:underline">
                Ver joias
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              {/* Lista de Itens */}
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map(item => {
                  const precoNum = parseFloat(item.produto.preco);
                  const subtotal = precoNum * item.quantidade;
                  const totalDisponivel = item.produto.qtd_disponivel;
                  
                  return (
                    <div key={`${item.produto.id}-${item.tamanho.id}`} className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-lg shadow-sm">
                      <img src={HTTPToHTTTS(item.produto.imagens[0]?.imagem) || '/placeholder.svg'} alt={item.produto.nome} className="w-full md:w-28 h-28 object-cover rounded-md" />
                      
                      <div className="flex-grow">
                        <p className="font-bold text-lg">{item.produto.nome}</p>
                        <p className="text-sm text-petroleo/80">Tamanho: Aro {item.tamanho.tamanho.valor}</p>
                        <p className="text-sm text-petroleo/80">{formatBRL(precoNum)} / unidade</p>
                      </div>

                      <div className="flex items-center gap-4">
                        {/* Seletor de Quantidade */}
                        <div className="flex items-center border rounded-md">
                          <button onClick={() => updateQuantity(item.produto.id, item.tamanho.id, item.quantidade - 1)} className="p-2 disabled:opacity-50" disabled={item.quantidade <= 1}><CircleMinus size={20} /></button>
                          <span className="px-3 font-semibold">{item.quantidade}</span>
                          <button onClick={() => updateQuantity(item.produto.id, item.tamanho.id, item.quantidade + 1)} className="p-2 disabled:opacity-50" disabled={item.quantidade >= totalDisponivel}><CirclePlus size={20} /></button>
                        </div>
                        
                        {/* Subtotal e Remover */}
                        <div className="text-right w-24">
                          <p className="font-bold">{formatBRL(subtotal)}</p>
                          <button onClick={() => removeFromCart(item.produto.id, item.tamanho.id)} className="text-xs text-red-600 hover:underline">Remover</button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Resumo do Pedido */}
              <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm sticky top-24">
                <h2 className="text-2xl font-BodoniMT border-b pb-4 mb-4">Resumo do Pedido</h2>
                <div className="flex justify-between mb-2">
                  <span>Subtotal</span>
                  <span>{formatBRL(getCartTotal())}</span>
                </div>
                <div className="flex justify-between mb-6">
                  <span>Frete</span>
                  <span className="text-sm">A calcular</span>
                </div>
                <div className="flex justify-between font-bold text-xl border-t pt-4 mb-6">
                  <span>Total</span>
                  <span>{formatBRL(getCartTotal())}</span>
                </div>
                <button onClick={handleCheckout} className="w-full py-3 bg-petroleo text-white font-bold rounded-lg hover:bg-douradoFosco transition-colors">
                  Finalizar Compra
                </button>
                <button onClick={clearCart} className="w-full mt-2 text-sm text-red-600 hover:underline">
                  Limpar Carrinho
                </button>
              </div>
            </div>
          )}
        </main>

        <WhatsApp />
        <Cookies />
        <PreFooter />
        <Footer />
      </div>
    </>
  );
}