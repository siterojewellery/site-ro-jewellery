import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ProdutoDetail, TamanhoProduto } from '../../services/interfaces/apiInterfaces';
import AlertDialog from '../../components/ui/AlertDialog';

export interface CartItem {
  produto: ProdutoDetail;
  tamanho: TamanhoProduto;
  quantidade: number;
}

interface CartContextType {
  cartItems: CartItem[];
  // CORREÇÃO: A função agora retorna um booleano para indicar sucesso
  addToCart: (produto: ProdutoDetail, tamanho: TamanhoProduto, quantidade: number) => boolean;
  updateQuantity: (produtoId: string, tamanhoId: string, newQuantity: number) => void;
  removeFromCart: (produtoId: string, tamanhoId: string) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getItemCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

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

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogInfo, setDialogInfo] = useState({ 
    title: '', 
    message: '', 
    type: 'info' as 'info' | 'success' | 'warning'
  });

  useEffect(() => {
    try {
      localStorage.setItem('roalves_cart', JSON.stringify(cartItems));
    } catch (error) {
      console.error("Falha ao salvar o carrinho no localStorage", error);
    }
  }, [cartItems]);

  // CORREÇÃO: A função agora retorna um booleano
  const addToCart = (produto: ProdutoDetail, tamanho: TamanhoProduto, quantidade: number): boolean => {
    let success = false;
    setCartItems(prevItems => {
      const totalInCart = prevItems
        .filter(item => item.produto.id === produto.id)
        .reduce((sum, item) => sum + item.quantidade, 0);

      if (totalInCart + quantidade > produto.qtd_disponivel) {
        setDialogInfo({
          title: "Estoque Insuficiente",
          message: `Você já tem ${totalInCart} unidade(s) deste produto no carrinho. O limite disponível é ${produto.qtd_disponivel}.`,
          type: 'warning'
        });
        setDialogOpen(true);
        success = false;
        return prevItems;
      }

      const existingItem = prevItems.find(item => item.produto.id === produto.id && item.tamanho.id === tamanho.id);
      
      success = true; // A partir daqui, a operação é um sucesso
      if (existingItem) {
        return prevItems.map(item =>
          item.produto.id === produto.id && item.tamanho.id === tamanho.id
            ? { ...item, quantidade: item.quantidade + quantidade }
            : item
        );
      } else {
        return [...prevItems, { produto, tamanho, quantidade }];
      }
    });
    return success;
  };
  
  // ... (o resto das funções permanece igual) ...
  const updateQuantity = (produtoId: string, tamanhoId: string, newQuantity: number) => {
    setCartItems(prevItems => {
        if (newQuantity <= 0) {
            return prevItems.filter(item => !(item.produto.id === produtoId && item.tamanho.id === tamanhoId));
        }

        const itemToUpdate = prevItems.find(item => item.produto.id === produtoId && item.tamanho.id === tamanhoId);
        if (!itemToUpdate) return prevItems;

        const totalOfOtherSizes = prevItems
            .filter(item => item.produto.id === produtoId && item.tamanho.id !== tamanhoId)
            .reduce((sum, item) => sum + item.quantidade, 0);
        
        const availableStock = itemToUpdate.produto.qtd_disponivel - totalOfOtherSizes;

        if (newQuantity > availableStock) {
          setDialogInfo({
            title: "Limite de Estoque Atingido",
            message: `Você não pode adicionar mais deste item. O estoque disponível é ${availableStock}.`,
            type: 'warning'
          });
          setDialogOpen(true);
          return prevItems;
        }
        
        return prevItems.map(item => 
            item.produto.id === produtoId && item.tamanho.id === tamanhoId
            ? { ...item, quantidade: newQuantity }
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
      <AlertDialog
        isOpen={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title={dialogInfo.title}
        message={dialogInfo.message}
        type={dialogInfo.type}
      />
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}