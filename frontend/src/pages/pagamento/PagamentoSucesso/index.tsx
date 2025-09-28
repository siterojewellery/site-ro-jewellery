import StatusPagamentoLayout from "../_layout/StatusPagamentoLayout";
import { CheckCircle } from "lucide-react";

export default function PagamentoSucessoPage() {
  return (
    <>
      <title>Pagamento Aprovado - Rô Alves Joalheria</title>
      <meta name="robots" content="noindex, nofollow" />
      <StatusPagamentoLayout
        icone={<CheckCircle size={64} />}
        titulo="Pagamento Aprovado"
        subtitulo="O pagamento foi bem-sucedido. Entraremos em contato em breve com os detalhes do seu pedido."
        corTitulo="text-green-600"
      />
    </>
  );
}