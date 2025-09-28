import { useState, KeyboardEvent, useEffect } from "react";
import { Loader2, Truck } from "lucide-react";
import { cotarFrete } from "../../../services/FreteService";
import { FreteOption, UUID, Endereco } from "../../../services/interfaces/apiInterfaces";

interface CalculadoraFreteProps {
  produtoId: UUID;
  quantidade: number;
}

export default function CalculadoraFrete({ produtoId, quantidade }: CalculadoraFreteProps) {
  const [cep, setCep] = useState("");
  const [opcoesFrete, setOpcoesFrete] = useState<FreteOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Tenta carregar o CEP salvo no localStorage ao iniciar
    try {
      const savedEndereco = localStorage.getItem("roalves_endereco_cep");
      if (savedEndereco) {
        const endereco: Endereco = JSON.parse(savedEndereco);
        if (endereco.cep) setCep(endereco.cep);
      }
    } catch (e) { console.error("Falha ao ler CEP do localStorage", e); }
  }, []);

  const handleCotarFrete = async () => {
    const cepLimpo = cep.replace(/\D/g, '');
    if (cepLimpo.length !== 8) {
      setError("Por favor, digite um CEP válido com 8 dígitos.");
      return;
    }

    setLoading(true);
    setError(null);
    setOpcoesFrete([]);

    try {
      const { data } = await cotarFrete({
        cep_destino: cepLimpo,
        itens: [{ produto_id: produtoId, quantidade: quantidade }]
      });

      // --- FILTRO DE OPÇÕES INVÁLIDAS ---
      const opcoesValidas = data.filter(opcao => 
        opcao.name && 
        opcao.price != null && 
        !isNaN(parseFloat(opcao.price))
      );
      
      if (opcoesValidas.length > 0) {
        setOpcoesFrete(opcoesValidas);
      } else {
        setError("Nenhuma opção de frete encontrada para este CEP.");
      }
    } catch (err) {
      console.error("Erro ao cotar frete:", err);
      setError("Não foi possível calcular o frete. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };
  
  const handleCepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const cepFormatado = value.replace(/\D/g, '').replace(/^(\d{5})(\d)/, '$1-$2');
    if (cepFormatado.length <= 9) {
      setCep(cepFormatado);
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleCotarFrete();
    }
  };

  return (
    <div className="mt-auto pt-6">
      <h3 className="font-BodoniMT text-3xl mb-2">Calcular Frete</h3>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Digite seu CEP"
          value={cep}
          onChange={handleCepChange}
          onKeyDown={handleKeyDown}
          className="flex-grow border border-petroleo/30 rounded-md px-3 py-2 focus:ring-1 focus:ring-douradoFosco"
        />
        <button
          onClick={handleCotarFrete}
          disabled={loading}
          className="px-4 bg-petroleo/90 text-brancoPerola rounded-md hover:bg-douradoFosco disabled:bg-petroleo/50 disabled:cursor-wait flex items-center justify-center"
        >
          {loading ? <Loader2 className="animate-spin" size={20} /> : 'OK'}
        </button>
      </div>

      {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
      
      {!loading && opcoesFrete.length > 0 && (
        <div className="mt-4 space-y-2 border-t border-petroleo/10 pt-4">
          {opcoesFrete.map((opcao) => {
            const precoNum = parseFloat(opcao.price);
            const precoFormatado = !isNaN(precoNum) ? `R$ ${precoNum.toFixed(2).replace('.', ',')}` : '-';

            return (
              <div key={opcao.id} className="flex justify-between items-center text-sm p-2 bg-champanheClaro/50 rounded-md">
                <div className="flex items-center gap-2">
                  <Truck size={16} className="text-petroleo/80"/>
                  <span>{opcao.name}</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-petroleo">{precoFormatado}</span>
                  <p className="text-xs text-petroleo/70">Prazo: {opcao.delivery_time} dias úteis</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}