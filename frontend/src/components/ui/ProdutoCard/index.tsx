import { Link } from "react-router-dom";
import { ProdutoListItem } from "../../../services/interfaces/apiInterfaces";
import HTTPToHTTTS from "../../../utils/https";

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const PLACEHOLDER = '/placeholder.svg';

function normalizeImageUrl(url: string | null) {
  if (!url) return PLACEHOLDER;
  try { return new URL(url, API_BASE).toString(); } 
  catch (e) { return url; }
}

interface ProdutoCardProps {
  produto: ProdutoListItem;
}

export default function ProdutoCard({ produto }: ProdutoCardProps) {
  const precoNum = parseFloat(produto.preco);
  const precoFormatado = !isNaN(precoNum)
    ? `R$ ${precoNum.toFixed(2).replace('.', ',')}`
    : 'Preço a consultar';

  return (
    <Link 
      to={`/produto/${produto.id}`} 
      className="bg-brancoPerola font-MontserratRegular overflow-hidden transform transition-all duration-300 rounded-md hover:rounded-xl hover:scale-105 hover:shadow-xl border border-transparent hover:border-douradoFosco block group"
    >
      <div className="w-full aspect-3/2 overflow-hidden bg-[#f1efe9]">
        <img 
          src={HTTPToHTTTS(normalizeImageUrl(produto.primeiro_thumbnail || produto.primeira_imagem))} 
          alt={produto.nome} 
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
          loading="lazy" 
          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = PLACEHOLDER; }} 
        />
      </div>
      <div className="p-3 sm:p-4 text-left">
        <h3 className="text-[0.95rem] sm:text-lg font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
          {produto.nome}
        </h3>
        <p className="text-gray-600 mt-1 sm:mt-2 text-[0.9rem]">{precoFormatado}</p>
      </div>
    </Link>
  );
}