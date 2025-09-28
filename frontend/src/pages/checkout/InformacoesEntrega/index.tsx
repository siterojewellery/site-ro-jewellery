import { useNavigate } from "react-router-dom";
import { useForm, UseFormSetValue } from "react-hook-form";
import { useCheckout } from "../../../context/CheckoutContext";
import CheckoutLayout from "../_layout/CheckoutLayout";
import { Endereco } from "../../../services/interfaces/apiInterfaces";
import { consultarCep } from "../../../services/CepService";
import { UFS_BRASIL } from "../../../utils/constants";
import { Loader2 } from "lucide-react";
import { useEffect, useState, useCallback } from "react";

const useCep = (cep: string, setValue: UseFormSetValue<Endereco>) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const buscarEndereco = useCallback(async (cepLimpo: string) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await consultarCep(cepLimpo);
      if (!data.error) {
        setValue('logradouro', data.logradouro, { shouldValidate: true });
        setValue('bairro', data.bairro, { shouldValidate: true });
        setValue('cidade', data.cidade, { shouldValidate: true });
        setValue('uf', data.uf, { shouldValidate: true });
        document.getElementById('numero')?.focus();
      } else {
        setError(data.message);
      }
    } catch {
      setError("Não foi possível buscar o CEP. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }, [setValue]);

  useEffect(() => {
    const cepLimpo = (cep || '').replace(/\D/g, '');
    if (cepLimpo.length === 8) {
      buscarEndereco(cepLimpo);
    }
  }, [cep, buscarEndereco]);

  return { loading, error };
};

export default function InformacoesEntregaPage() {
  const navigate = useNavigate();
  const { saveEndereco, enderecoEntrega } = useCheckout();
  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm<Endereco>({
    defaultValues: (() => {
      // Se já houver um endereço no checkout, usa ele.
      if (enderecoEntrega) return enderecoEntrega;
      // Senão, tenta pegar do localStorage.
      try {
        const savedEndereco = localStorage.getItem("roalves_endereco_cep");
        if (savedEndereco) return JSON.parse(savedEndereco);
      } catch (e) {
        console.error("Falha ao ler endereço do localStorage para o checkout", e);
      }
      return {}; // Caso contrário, começa vazio.
    })()
});

  const cepValue = watch('cep');
  const { loading: cepLoading, error: cepError } = useCep(cepValue, setValue);

  const onSubmit = (data: Endereco) => {
    saveEndereco(data);
    navigate("/checkout/informacoes-de-contato");
  };

  const handleCepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const maskedValue = value
      .replace(/\D/g, '')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .substring(0, 9);
    setValue('cep', maskedValue, { shouldValidate: true });
  };

  return (
    <>
      <title>Informações de Entrega - Rô Alves Joalheria</title>
      <meta name="robots" content="noindex, nofollow" />
      <CheckoutLayout>
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-3xl font-BodoniMT mb-6 text-petroleo">Informações de Entrega</h1>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            
            <div>
              <label htmlFor="cep" className="block text-sm font-semibold mb-1">CEP</label>
              <div className="relative">
                <input 
                  {...register("cep", { required: "CEP é obrigatório", minLength: { value: 9, message: "CEP incompleto" } })} 
                  id="cep" 
                  placeholder="00000-000"
                  className="w-full p-2 border rounded-md"
                  onChange={handleCepChange}
                />
                {cepLoading && <Loader2 className="animate-spin absolute right-3 top-1/2 -translate-y-1/2 text-petroleo/50" />}
              </div>
              {errors.cep && <p className="text-red-500 text-xs mt-1">{errors.cep.message}</p>}
              {cepError && <p className="text-red-500 text-xs mt-1">{cepError}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label htmlFor="logradouro" className="block text-sm font-semibold mb-1">Logradouro</label>
                <input {...register("logradouro", { required: "Logradouro é obrigatório" })} id="logradouro" className="w-full p-2 border rounded-md" />
                {errors.logradouro && <p className="text-red-500 text-xs mt-1">{errors.logradouro.message}</p>}
              </div>
              <div>
                <label htmlFor="numero" className="block text-sm font-semibold mb-1">Número</label>
                <input {...register("numero", { required: "Número é obrigatório" })} id="numero" className="w-full p-2 border rounded-md" />
                {errors.numero && <p className="text-red-500 text-xs mt-1">{errors.numero.message}</p>}
              </div>
            </div>
            
            <div>
              <label htmlFor="complemento" className="block text-sm font-semibold mb-1">Complemento (opcional)</label>
              <input {...register("complemento")} id="complemento" className="w-full p-2 border rounded-md" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[2fr_2fr_1fr] gap-4">
              <div>
                  <label htmlFor="bairro" className="block text-sm font-semibold mb-1">Bairro</label>
                  <input {...register("bairro", { required: "Bairro é obrigatório" })} id="bairro" className="w-full p-2 border rounded-md" />
                  {errors.bairro && <p className="text-red-500 text-xs mt-1">{errors.bairro.message}</p>}
              </div>
              <div>
                  <label htmlFor="cidade" className="block text-sm font-semibold mb-1">Cidade</label>
                  <input {...register("cidade", { required: "Cidade é obrigatória" })} id="cidade" className="w-full p-2 border rounded-md" />
                  {errors.cidade && <p className="text-red-500 text-xs mt-1">{errors.cidade.message}</p>}
              </div>
              <div>
                  <label htmlFor="uf" className="block text-sm font-semibold mb-1">UF</label>
                  <select 
                      {...register("uf", { required: "UF é obrigatório" })} 
                      id="uf" 
                      className="w-full p-2 border rounded-md"
                  >
                      <option value="">--</option>
                      {UFS_BRASIL.map(uf => <option key={uf} value={uf}>{uf}</option>)}
                  </select>
                  {errors.uf && <p className="text-red-500 text-xs mt-1">{errors.uf.message}</p>}
              </div>
            </div>
            
            <button type="submit" className="w-full py-3 mt-6 bg-petroleo text-white font-bold rounded-lg hover:bg-douradoFosco transition-colors">
              Ir para Informações de Contato
            </button>
          </form>
        </div>
      </CheckoutLayout>
    </>
  );
}