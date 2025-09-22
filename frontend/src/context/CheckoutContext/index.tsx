import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Endereco, Contato } from '../../services/interfaces/apiInterfaces';

type CheckoutStep = 'carrinho' | 'entrega' | 'contato' | 'pagamento';

interface CheckoutContextType {
  enderecoEntrega: Endereco | null;
  contatoCliente: Contato | null;
  saveEndereco: (data: Endereco) => void;
  saveContato: (data: Contato) => void;
  allowedStep: CheckoutStep;
}

const CheckoutContext = createContext<CheckoutContextType | undefined>(undefined);

const getInitialStep = (): CheckoutStep => {
  try {
    const step = localStorage.getItem('checkout_step') as CheckoutStep;
    return step || 'carrinho';
  } catch {
    return 'carrinho';
  }
};

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [enderecoEntrega, setEnderecoEntrega] = useState<Endereco | null>(null);
  const [contatoCliente, setContatoCliente] = useState<Contato | null>(null);
  const [allowedStep, setAllowedStep] = useState<CheckoutStep>(getInitialStep);

  useEffect(() => {
    try {
      localStorage.setItem('checkout_step', allowedStep);
    } catch (error) {
      console.error("Falha ao salvar o passo do checkout", error);
    }
  }, [allowedStep]);

  const saveEndereco = (data: Endereco) => {
    setEnderecoEntrega(data);
    setAllowedStep('contato'); // Permite o próximo passo
  };

  const saveContato = (data: Contato) => {
    setContatoCliente(data);
    setAllowedStep('pagamento'); // Permite o próximo passo
  };

  return (
    <CheckoutContext.Provider value={{ enderecoEntrega, contatoCliente, saveEndereco, saveContato, allowedStep }}>
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const context = useContext(CheckoutContext);
  if (context === undefined) {
    throw new Error('useCheckout must be used within a CheckoutProvider');
  }
  return context;
}