import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useCheckout } from "../../../context/CheckoutContext";
import CheckoutLayout from "../_layout/CheckoutLayout";
import { Contato } from "../../../services/interfaces/apiInterfaces";
import { maskCPF, maskTelefone } from "../../../utils/masks";

export default function InformacoesContatoPage() {
  const navigate = useNavigate();
  const { saveContato, contatoCliente } = useCheckout();
  const { register, handleSubmit, formState: { errors }, setValue } = useForm<Contato>({
    defaultValues: contatoCliente || {}
  });

  const onSubmit = (data: Contato) => {
    // Remove as máscaras antes de salvar/enviar
    const dataLimpa = {
      ...data,
      cpf: data.cpf.replace(/\D/g, ''),
      whatsapp: data.whatsapp.replace(/\D/g, ''),
    };
    saveContato(dataLimpa);
    navigate("/checkout/confirmacao-da-compra");
  };

  const handleCpfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue('cpf', maskCPF(e.target.value));
  };

  const handleTelefoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue('whatsapp', maskTelefone(e.target.value));
  };

  return (
    <CheckoutLayout>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-BodoniMT mb-6 text-petroleo">Informações de Contato</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="nome" className="block text-sm font-semibold mb-1">Nome</label>
              <input {...register("nome", { required: "Nome é obrigatório" })} id="nome" className="w-full p-2 border rounded-md" />
              {errors.nome && <p className="text-red-500 text-xs mt-1">{errors.nome.message}</p>}
            </div>
            <div>
              <label htmlFor="sobrenome" className="block text-sm font-semibold mb-1">Sobrenome</label>
              <input {...register("sobrenome", { required: "Sobrenome é obrigatório" })} id="sobrenome" className="w-full p-2 border rounded-md" />
              {errors.sobrenome && <p className="text-red-500 text-xs mt-1">{errors.sobrenome.message}</p>}
            </div>
          </div>
          <div>
            <label htmlFor="cpf" className="block text-sm font-semibold mb-1">CPF</label>
            <input 
              {...register("cpf", { 
                required: "CPF é obrigatório",
                minLength: { value: 14, message: "CPF inválido" }
              })} 
              id="cpf" 
              className="w-full p-2 border rounded-md"
              onChange={handleCpfChange}
              maxLength={14}
              placeholder="000.000.000-00"
            />
            {errors.cpf && <p className="text-red-500 text-xs mt-1">{errors.cpf.message}</p>}
          </div>
           <div>
            <label htmlFor="email" className="block text-sm font-semibold mb-1">E-mail</label>
            <input 
              {...register("email", { 
                required: "E-mail é obrigatório",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Endereço de e-mail inválido"
                }
              })} 
              id="email" 
              type="email"
              className="w-full p-2 border rounded-md"
              placeholder="seuemail@exemplo.com"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>
           <div>
            <label htmlFor="whatsapp" className="block text-sm font-semibold mb-1">WhatsApp</label>
            <input 
              {...register("whatsapp", { 
                required: "WhatsApp é obrigatório",
                minLength: { value: 15, message: "Número inválido" }
              })} 
              id="whatsapp" 
              className="w-full p-2 border rounded-md"
              onChange={handleTelefoneChange}
              maxLength={15}
              placeholder="(00) 00000-0000"
            />
            {errors.whatsapp && <p className="text-red-500 text-xs mt-1">{errors.whatsapp.message}</p>}
          </div>
          <button type="submit" className="w-full py-3 bg-petroleo text-white font-bold rounded-lg hover:bg-douradoFosco transition-colors">
            Ir para Pagamento
          </button>
        </form>
      </div>
    </CheckoutLayout>
  );
}