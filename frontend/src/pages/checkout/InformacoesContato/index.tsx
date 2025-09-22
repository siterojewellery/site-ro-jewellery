//TODO
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useCheckout } from "../../../context/CheckoutContext";
import CheckoutLayout from "../_layout/CheckoutLayout";
import { Contato } from "../../../services/interfaces/apiInterfaces";

export default function InformacoesContatoPage() {
  const navigate = useNavigate();
  const { saveContato } = useCheckout();
  const { register, handleSubmit, formState: { errors } } = useForm<Contato>();

  const onSubmit = (data: Contato) => {
    saveContato(data);
    navigate("/checkout/confirmacao-da-compra");
  };

  return (
    <CheckoutLayout>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-BodoniMT mb-6 text-petroleo">Informações de Contato</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* ... (campos do formulário - nome, sobrenome, cpf, email, whatsapp) ... */}
          <div>
            <label htmlFor="nome" className="block text-sm font-semibold mb-1">Nome</label>
            <input {...register("nome", { required: "Nome é obrigatório" })} id="nome" className="w-full p-2 border rounded-md" />
            {errors.nome && <p className="text-red-500 text-xs mt-1">{errors.nome.message}</p>}
          </div>

          {/* Adicionar os outros campos */}
          
          <button type="submit" className="w-full py-3 bg-petroleo text-white font-bold rounded-lg hover:bg-douradoFosco transition-colors">
            Ir para Pagamento
          </button>
        </form>
      </div>
    </CheckoutLayout>
  );
}