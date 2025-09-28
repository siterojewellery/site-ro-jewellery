import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../../../context/CartContext";
import { useCheckout } from "../../../context/CheckoutContext";
import { cotarFrete } from "../../../services/FreteService";
import { createPedido } from "../../../services/PedidoService";
import { FreteOption, PedidoCreateInput } from "../../../services/interfaces/apiInterfaces";
import CheckoutLayout from "../_layout/CheckoutLayout";
import { Loader2, AlertCircle, Truck } from "lucide-react";

const formatBRL = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function ConfirmacaoCompraPage() {
  const navigate = useNavigate();
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { enderecoEntrega, contatoCliente, resetCheckout } = useCheckout();
  const [loadingPagamento, setLoadingPagamento] = useState(false);
  const [pagamentoError, setPagamentoError] = useState<string | null>(null);

  const [opcoesFrete, setOpcoesFrete] = useState<FreteOption[]>([]);
  const [freteSelecionado, setFreteSelecionado] = useState<FreteOption | null>(null);
  const [loadingFrete, setLoadingFrete] = useState(true);
  const [freteError, setFreteError] = useState<string | null>(null);

  useEffect(() => {
    if (enderecoEntrega?.cep && cartItems.length > 0) {
      cotarFrete({
        cep_destino: enderecoEntrega.cep.replace(/\D/g, ''),
        itens: cartItems.map(item => ({ produto_id: item.produto.id, quantidade: item.quantidade }))
      }).then(({ data }) => {
        const validas = data.filter(opt => opt.name && opt.price != null && !isNaN(parseFloat(opt.price)));
        setOpcoesFrete(validas);
        if (validas.length > 0) {
          setFreteSelecionado(validas[0]);
        } else {
          setFreteError("Nenhuma opção de frete encontrada para o seu endereço.");
        }
      }).catch(() => {
        setFreteError("Não foi possível calcular o frete. Tente novamente.");
      }).finally(() => {
        setLoadingFrete(false);
      });
    } else {
        setLoadingFrete(false);
        setFreteError("Endereço de entrega não informado para calcular o frete.");
    }
  }, [enderecoEntrega?.cep, cartItems]);

  const handlePagar = async () => {
    if (!freteSelecionado || !enderecoEntrega || !contatoCliente) {
      alert("Dados de contato, entrega e frete são obrigatórios.");
      return;
    }
    setLoadingPagamento(true);
    setPagamentoError(null); // Limpa erros antigos

    const pedidoData: PedidoCreateInput = {
      contato_cliente: contatoCliente,
      endereco_entrega: {
        ...enderecoEntrega,
        numero: Number(enderecoEntrega.numero),
        complemento: enderecoEntrega.complemento || null,
      },
      itens: cartItems.map(item => ({
        tamanho_id: item.tamanho.id,
        quantidade: item.quantidade
      })),
      frete_escolhido: {
        transportadora: freteSelecionado.name,
        servico_id: freteSelecionado.id,
        preco_frete: freteSelecionado.price, // Envia como string, conforme a API espera
        entrega_estimada_dias: freteSelecionado.delivery_time,
      }
    };
    
    try {
      const { data } = await createPedido(pedidoData);
      clearCart();
      window.location.href = data.url_pagamento;
    } catch (error) {
      console.error("Erro ao criar pedido:", error);
      setPagamentoError("Falha ao iniciar o pagamento. Por favor, tente novamente.");
      setLoadingPagamento(false);
      navigate("/pagamento/erro");
    }
  };

  const totalCarrinho = getCartTotal();
  const precoFrete = freteSelecionado ? parseFloat(freteSelecionado.price) : 0;
  const totalFinal = totalCarrinho + precoFrete;

  return (
    <>
      <title>Confirmação e Pagamento - Rô Alves Joalheria</title>
      <meta name="robots" content="noindex, nofollow" />
      <CheckoutLayout>
        <div className="bg-white p-6 md:p-8 rounded-lg shadow-md">
          <h1 className="text-3xl font-BodoniMT mb-6">Confirmação e Pagamento</h1>
          
          {/* Sumário dos Itens */}
          <div className="space-y-4 border-b pb-4 mb-4">
              <h2 className="text-xl font-BodoniMT text-petroleo">Itens no carrinho</h2>
              {cartItems.map(item => (
                  <div key={item.tamanho.id} className="flex justify-between items-center text-sm">
                      <span className="pr-4">{item.quantidade}x {item.produto.nome} (Aro {item.tamanho.tamanho.valor})</span>
                      <span className="font-semibold whitespace-nowrap">{formatBRL(parseFloat(item.produto.preco) * item.quantidade)}</span>
                  </div>
              ))}
          </div>

          {/* Frete */}
          <div className="border-b pb-4 mb-4">
            <h2 className="text-xl font-BodoniMT mb-4">Selecione o Frete</h2>
            {loadingFrete && <div className="flex items-center gap-2 text-petroleo/80"><Loader2 className="animate-spin" /> Calculando frete...</div>}
            {freteError && <div className="flex items-center gap-2 text-red-600"><AlertCircle/> {freteError}</div>}
            <div className="space-y-2">
              {opcoesFrete.map(opcao => (
                <label key={opcao.id} className="flex items-center justify-between p-3 border rounded-md cursor-pointer has-[:checked]:bg-champanheClaro/50 has-[:checked]:border-douradoFosco transition-all">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="frete" value={opcao.id} checked={freteSelecionado?.id === opcao.id} onChange={() => setFreteSelecionado(opcao)} className="h-4 w-4 accent-douradoFosco"/>
                    <Truck size={20} className="text-petroleo/70"/>
                    <div className="flex flex-col">
                      <span className="font-semibold">{opcao.name}</span>
                      <span className="text-xs text-petroleo/70">Entrega em até {opcao.delivery_time} dias úteis</span>
                    </div>
                  </div>
                  <span className="font-semibold">{formatBRL(parseFloat(opcao.price))}</span>
                </label>
              ))}
            </div>
          </div>
          
          <div className="flex justify-between font-bold text-2xl mt-6">
              <span>Total</span>
              <span>{formatBRL(totalFinal)}</span>
          </div>

          {pagamentoError && (
              <div className="my-4 p-3 bg-red-100 border-l-4 border-red-500 text-red-700">
                  <p>{pagamentoError}</p>
              </div>
          )}

          <button onClick={handlePagar} disabled={loadingPagamento || !freteSelecionado} className="w-full mt-6 py-3 bg-petroleo text-white font-bold rounded-lg hover:bg-douradoFosco disabled:bg-petroleo/50 disabled:cursor-not-allowed flex items-center justify-center">
            {loadingPagamento ? (
              <>
                <Loader2 className="animate-spin mr-2" />
                Redirecionando...
              </>
            ) : "Pagar com Mercado Pago"}
          </button>
        </div>
      </CheckoutLayout>
  </>
  );
}