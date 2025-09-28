import { useState, FormEvent } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import Header from "../../components/ui/Header";
import PreFooter from "../../components/ui/PreFooter";
import Footer from "../../components/ui/Footer";
import WhatsApp from "../../components/ui/WhatsApp";
import Cookies from "../../components/ui/Cookies"; 

export default function ContatoPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const nome = formData.get('nome');
    const email = formData.get('email');
    const assunto = formData.get('assunto');
    const mensagem = formData.get('mensagem');

    const whatsAppMessage = `
Olá! Gostaria de fazer um contato a partir do site.

*Nome:* ${nome}
*E-mail:* ${email}
*Assunto:* ${assunto}

*Mensagem:*
${mensagem}
    `.trim();

    const WHATS_NUM_E164 = "5521984744189";
    const whatsappUrl = `https://wa.me/${WHATS_NUM_E164}?text=${encodeURIComponent(whatsAppMessage)}`;

    // Abre o link em uma nova aba
    window.open(whatsappUrl, '_blank');

    setSent(true);
    e.currentTarget.reset();

    setTimeout(() => setSent(false), 5000);
  };

  const WHATS_HREF = `https://wa.me/5521984744189?text=${encodeURIComponent("Olá! Gostaria de mais informações.")}`;

  return (
    <>
      <title>Fale Conosco - Rô Alves Joalheria</title>
      <meta name="description" content="Entre em contato com a Rô Alves Joalheria. Envie sua mensagem, tire dúvidas sobre joias personalizadas ou agende um atendimento." />
      <meta property="og:title" content="Fale Conosco - Rô Alves Joalheria" />
      <meta property="og:description" content="Tire suas dúvidas sobre joias personalizadas ou agende um atendimento." />

      <div className="bg-brancoPerola text-petroleo">
        <Header />
        
        <main className="container mx-auto px-4 py-8 md:py-12">
          {/* Hero */}
          <section className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-BodoniMT mb-3">
              Fale Conosco
            </h1>
            <p className="font-MontserratRegular text-petroleo/80 max-w-2xl mx-auto">
              Dúvidas, pedidos especiais ou transformações? Envie sua mensagem —
              vamos adorar atender você.
            </p>
          </section>

          {/* Grid Principal */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            
            {/* Coluna de Informações (Esquerda) */}
            <div className="bg-white/50 border border-petroleo/10 rounded-lg p-6 shadow-sm">
              <h2 className="font-BodoniMT text-2xl mb-6">Atendimento</h2>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-douradoFosco text-white flex-shrink-0"><Mail size={20} /></span>
                  <div>
                    <strong className="block font-semibold">E-mail</strong>
                    <a href="mailto:contato@roalves.com.br" className="text-sm text-petroleo/90 hover:underline">contato@roalves.com.br</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-douradoFosco text-white flex-shrink-0"><Phone size={20} /></span>
                  <div>
                    <strong className="block font-semibold">Telefone / WhatsApp</strong>
                    <a href={WHATS_HREF} target="_blank" rel="noreferrer" className="text-sm text-petroleo/90 hover:underline">+55 (21) 98474-4189</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-douradoFosco text-white flex-shrink-0"><MapPin size={20} /></span>
                  <div>
                    <strong className="block font-semibold">Endereço</strong>
                    <span className="text-sm text-petroleo/90">São Paulo — SP (Atendimento com hora marcada)</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-douradoFosco text-white flex-shrink-0"><Clock size={20} /></span>
                  <div>
                    <strong className="block font-semibold">Tempo de resposta</strong>
                    <span className="text-sm text-petroleo/90">Responderemos assim que possível.</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Coluna do Formulário (Direita) */}
            <div className="bg-white/50 border border-petroleo/10 rounded-lg p-6 shadow-sm">
              <h2 className="font-BodoniMT text-2xl mb-6">Envie sua mensagem</h2>
              
              {sent && (
                <div className="bg-champanheClaro border-l-4 border-douradoFosco text-petroleo p-4 mb-6 rounded" role="status">
                  <p>Obrigado! Sua mensagem foi aberta no WhatsApp para envio.</p>
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="nome" className="block text-sm font-semibold mb-1">Nome completo</label>
                    <input id="nome" name="nome" type="text" required className="w-full p-2 border border-petroleo/20 rounded-md focus:ring-1 focus:ring-petroleo focus:border-petroleo" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold mb-1">E-mail</label>
                    <input id="email" name="email" type="email" required className="w-full p-2 border border-petroleo/20 rounded-md focus:ring-1 focus:ring-petroleo focus:border-petroleo" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="telefone" className="block text-sm font-semibold mb-1">Telefone (opcional)</label>
                    <input id="telefone" name="telefone" type="tel" className="w-full p-2 border border-petroleo/20 rounded-md focus:ring-1 focus:ring-petroleo focus:border-petroleo" />
                  </div>
                  <div>
                    <label htmlFor="assunto" className="block text-sm font-semibold mb-1">Assunto</label>
                    <input id="assunto" name="assunto" type="text" required className="w-full p-2 border border-petroleo/20 rounded-md focus:ring-1 focus:ring-petroleo focus:border-petroleo" />
                  </div>
                </div>

                <div>
                  <label htmlFor="mensagem" className="block text-sm font-semibold mb-1">Mensagem</label>
                  <textarea id="mensagem" name="mensagem" rows={5} required className="w-full p-2 border border-petroleo/20 rounded-md focus:ring-1 focus:ring-petroleo focus:border-petroleo resize-y" />
                </div>

                <div className="text-right">
                  <button type="submit" className="px-8 py-3 bg-petroleo text-brancoPerola font-semibold rounded-lg hover:bg-douradoFosco/90 border-2 border-transparent transition-colors">
                    ENVIAR MENSAGEM
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>
        
        <WhatsApp />
        <Cookies />
        <PreFooter />
        <Footer />
      </div>
    </>
  );
}