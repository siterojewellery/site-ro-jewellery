import StatusPagamentoLayout from "../_layout/StatusPagamentoLayout";
import { XCircle } from "lucide-react";

export default function PagamentoRecusadoPage() {
  return (
    <>
      <title>Pagamento Recusado - Rô Alves Joalheria</title>
      <meta name="robots" content="noindex, nofollow" />
      <StatusPagamentoLayout
        icone={<XCircle size={64} />}
        titulo="Pagamento Recusado"
        subtitulo="O pagamento não foi autorizado. Verifique os dados inseridos ou tente com outra forma de pagamento."
        corTitulo="text-red-600"
      />
    </>
  );
}