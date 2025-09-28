import StatusPagamentoLayout from "../_layout/StatusPagamentoLayout";
import { AlertCircle } from "lucide-react";

export default function PagamentoErroPage() {
  return (
    <>
      <title>Erro no Pagamento - Rô Alves Joalheria</title>
      <meta name="robots" content="noindex, nofollow" />

      <StatusPagamentoLayout
        icone={<AlertCircle size={64} />}
        titulo="Erro no Pagamento"
        subtitulo="Houve um erro ao processar o seu pagamento. Por favor, tente novamente mais tarde ou entre em contato conosco."
        corTitulo="text-red-600"
      />
    </>
  );
}