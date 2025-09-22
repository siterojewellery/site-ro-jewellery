import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ProdutoDetail, TamanhoProduto } from '../../services/interfaces/apiInterfaces';

// Define como um item do carrinho será estruturado
export interface CartItem {
  produto: ProdutoDetail;
  tamanho: TamanhoProduto;
  quantidade: number;
}

// Define o que o nosso contexto vai fornecer
interface CartContextType {
  cartItems: CartItem[];
  addToCart: (produto: ProdutoDetail, tamanho: TamanhoProduto, quantidade: number) => void;
  updateQuantity: (produtoId: string, tamanhoId: string, newQuantity: number) => void;
  removeFromCart: (produtoId: string, tamanhoId: string) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getItemCount: () => number;
}

// Cria o contexto
const CartContext = createContext<CartContextType | undefined>(undefined);

// Cria o Provedor do contexto
export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const storedCart = localStorage.getItem('roalves_cart');
      return storedCart ? JSON.parse(storedCart) : [];
    } catch (error) {
      console.error("Falha ao carregar o carrinho do localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('roalves_cart', JSON.stringify(cartItems));
    } catch (error) {
      console.error("Falha ao salvar o carrinho no localStorage", error);
    }
  }, [cartItems]);

  const addToCart = (produto: ProdutoDetail, tamanho: TamanhoProduto, quantidade: number) => {
    setCartItems(prevItems => {
      // 1. Verifica o estoque total do produto já no carrinho
      const totalInCart = prevItems
        .filter(item => item.produto.id === produto.id)
        .reduce((sum, item) => sum + item.quantidade, 0);

      if (totalInCart + quantidade > produto.qtd_disponivel) {
        alert(`Erro: Estoque insuficiente. Você já tem ${totalInCart} no carrinho e o limite é ${produto.qtd_disponivel}.`);
        return prevItems;
      }

      // 2. Verifica se o item (mesmo produto E mesmo tamanho) já existe
      const existingItem = prevItems.find(item => item.produto.id === produto.id && item.tamanho.id === tamanho.id);

      if (existingItem) {
        // Se existe, atualiza a quantidade
        return prevItems.map(item =>
          item.produto.id === produto.id && item.tamanho.id === tamanho.id
            ? { ...item, quantidade: item.quantidade + quantidade }
            : item
        );
      } else {
        // Se não existe, adiciona o novo item
        return [...prevItems, { produto, tamanho, quantidade }];
      }
    });
  };
  
  const updateQuantity = (produtoId: string, tamanhoId: string, newQuantity: number) => {
    setCartItems(prevItems => {
        if (newQuantity <= 0) {
            // Se a nova quantidade for zero ou menos, remove o item
            return prevItems.filter(item => !(item.produto.id === produtoId && item.tamanho.id === tamanhoId));
        }

        const itemToUpdate = prevItems.find(item => item.produto.id === produtoId && item.tamanho.id === tamanhoId);
        if (!itemToUpdate) return prevItems;

        const totalOfOtherSizes = prevItems
            .filter(item => item.produto.id === produtoId && item.tamanho.id !== tamanhoId)
            .reduce((sum, item) => sum + item.quantidade, 0);

        // Limita a nova quantidade ao estoque disponível
        const limitedQuantity = Math.min(newQuantity, itemToUpdate.produto.qtd_disponivel - totalOfOtherSizes);

        return prevItems.map(item => 
            item.produto.id === produtoId && item.tamanho.id === tamanhoId
            ? { ...item, quantidade: limitedQuantity }
            : item
        );
    });
  };

  const removeFromCart = (produtoId: string, tamanhoId: string) => {
    setCartItems(prevItems => prevItems.filter(item => !(item.produto.id === produtoId && item.tamanho.id === tamanhoId)));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
        const price = parseFloat(item.produto.preco);
        return total + (price * item.quantidade);
    }, 0);
  };
  
  const getItemCount = () => {
    return cartItems.reduce((total, item) => total + item.quantidade, 0);
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, updateQuantity, removeFromCart, clearCart, getCartTotal, getItemCount }}>
      {children}
    </CartContext.Provider>
  );
}

// Hook customizado para usar o contexto facilmente
export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}