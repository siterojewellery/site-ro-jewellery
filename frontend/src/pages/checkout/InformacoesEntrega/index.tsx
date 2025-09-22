//TODO
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useCheckout } from "../../../context/CheckoutContext";
import CheckoutLayout from "../_layout/CheckoutLayout";
import { Endereco } from "../../../services/interfaces/apiInterfaces";

export default function InformacoesEntregaPage() {
  const navigate = useNavigate();
  const { saveEndereco } = useCheckout();
  const { register, handleSubmit, formState: { errors } } = useForm<Endereco>();

  const onSubmit = (data: Endereco) => {
    saveEndereco(data);
    navigate("/checkout/informacoes-de-contato");
  };

  return (
    <CheckoutLayout>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-BodoniMT mb-6 text-petroleo">Informações de Entrega</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* ... (campos do formulário - CEP, Logradouro, etc.) ... */}
          <div>
            <label htmlFor="cep" className="block text-sm font-semibold mb-1">CEP</label>
            <input {...register("cep", { required: "CEP é obrigatório" })} id="cep" className="w-full p-2 border rounded-md" />
            {errors.cep && <p className="text-red-500 text-xs mt-1">{errors.cep.message}</p>}
          </div>

          {/* Adicionar os outros campos */}

          <button type="submit" className="w-full py-3 bg-petroleo text-white font-bold rounded-lg hover:bg-douradoFosco transition-colors">
            Ir para Informações de Contato
          </button>
        </form>
      </div>
    </CheckoutLayout>
  );
}