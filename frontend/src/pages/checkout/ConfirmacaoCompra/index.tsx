//TODO
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../../context/CartContext";
import { useCheckout } from "../../../context/CheckoutContext";
import { cotarFrete } from "../../../services/FreteService";
import { createPedido } from "../../../services/PedidoService";
import { FreteOption, PedidoCreateInput } from "../../../services/interfaces/apiInterfaces";
import CheckoutLayout from "../_layout/CheckoutLayout";
import { Loader2 } from "lucide-react";

export default function ConfirmacaoCompraPage() {
  const navigate = useNavigate();
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { enderecoEntrega, contatoCliente } = useCheckout();

  const [opcoesFrete, setOpcoesFrete] = useState<FreteOption[]>([]);
  const [freteSelecionado, setFreteSelecionado] = useState<FreteOption | null>(null);
  const [loadingFrete, setLoadingFrete] = useState(true);
  const [loadingPagamento, setLoadingPagamento] = useState(false);

  // ... (Efeito para buscar frete assim que a página carrega)

  const handlePagar = async () => {
    if (!freteSelecionado || !enderecoEntrega || !contatoCliente) {
      alert("Por favor, selecione uma opção de frete.");
      return;
    }
    setLoadingPagamento(true);

    const pedidoData: PedidoCreateInput = {
        // ... Montar o objeto do pedido com os dados dos contextos (TODO)
    };

    try {
      const { data } = await createPedido(pedidoData);
      window.location.href = data.url_pagamento; // Redireciona para o Mercado Pago
      clearCart();
    } catch (error) {
      console.error("Erro ao criar pedido:", error);
      navigate("/pagamento/erro");
    }
  };

  const totalFinal = getCartTotal() + (freteSelecionado ? parseFloat(freteSelecionado.price) : 0);

  return (
    <CheckoutLayout>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-BodoniMT mb-6">Confirmação e Pagamento</h1>
        {/* ... (Exibir sumário do pedido, endereço, contato) (TODO) ... */}
        
        {/* Seção de Frete */}
        <h2 className="text-xl font-BodoniMT mt-6 mb-4">Selecione o Frete</h2>
        {loadingFrete && <Loader2 className="animate-spin" />}
        {/* ... (Mapear opcoesFrete e criar inputs de rádio) (TODO) ... */}
        
        <div className="text-right font-bold text-2xl mt-6">
            Total: {totalFinal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
        </div>

        <button onClick={handlePagar} disabled={loadingPagamento} className="w-full mt-4 py-3 bg-petroleo text-white font-bold rounded-lg hover:bg-douradoFosco">
          {loadingPagamento ? <Loader2 className="animate-spin mx-auto" /> : "Pagar com Mercado Pago"}
        </button>
      </div>
    </CheckoutLayout>
  );
}