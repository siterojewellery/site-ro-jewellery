import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import Header from "../../../components/ui/Header";
import Footer from "../../../components/ui/Footer";

const steps = [
  { path: "/carrinho", label: "Carrinho" },
  { path: "/checkout/informacoes-de-entrega", label: "Entrega" },
  { path: "/checkout/informacoes-de-contato", label: "Contato" },
  { path: "/checkout/confirmacao-da-compra", label: "Pagamento" },
];

export default function CheckoutLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const activeIndex = steps.findIndex(step => pathname.startsWith(step.path));

  return (
    <div className="flex flex-col min-h-screen bg-brancoPerola">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="flex items-center justify-center mb-8 text-xs md:text-base space-x-1 md:space-x-2">
          {steps.map((step, index) => (
            <div key={step.path} className="flex items-center">
              <span className={`
                px-2 py-1 rounded-md
                ${index <= activeIndex ? 'font-bold text-petroleo' : 'text-petroleo/60'}
                ${index < activeIndex ? 'hover:underline' : ''}
              `}>
                {index < activeIndex ? <Link to={step.path}>{step.label}</Link> : step.label}
              </span>
              {index < steps.length - 1 && <span className="mx-1 text-petroleo/40">{'>'}</span>}
            </div>
          ))}
        </div>
        
        <div className="max-w-3xl mx-auto">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}