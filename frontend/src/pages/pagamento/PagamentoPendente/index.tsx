import StatusPagamentoLayout from "../_layout/StatusPagamentoLayout";
import { Clock } from "lucide-react";

export default function PagamentoPendentePage() {
  return (
    <>
      <title>Pagamento Pendente - Rô Alves Joalheria</title>
      <meta name="robots" content="noindex, nofollow" />
      <StatusPagamentoLayout
        icone={<Clock size={64} />}
        titulo="Pagamento Pendente"
        subtitulo="Seu pagamento está pendente de confirmação. Assim que for aprovado, entraremos em contato com os detalhes do pedido."
        corTitulo="text-douradoFosco"
      />
    </>
  );
}