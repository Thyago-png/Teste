import React, { createContext, useState, useContext } from 'react';

// Tipagem de como é o prato no carrinho
export interface CartItem {
  id: string;
  nome: string;
  preco: number;
  imagem: string;
  quantidade: number;
}

interface CartContextType {
  cart: CartItem[];
  adicionarAoCarrinho: (item: Omit<CartItem, 'quantidade'>) => void;
  removerDoCarrinho: (id: string) => void;
  limparCarrinho: () => void;
  valorTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  const adicionarAoCarrinho = (novoItem: Omit<CartItem, 'quantidade'>) => {
    setCart((itemsAtuais) => {
      const itemExiste = itemsAtuais.find((item) => item.id === novoItem.id);
      
      if (itemExiste) {
        // Se o prato já está no carrinho, aumenta a quantidade
        return itemsAtuais.map((item) =>
          item.id === novoItem.id ? { ...item, quantidade: item.quantidade + 1 } : item
        );
      }
      // Se for novo, adiciona com quantidade 1
      return [...itemsAtuais, { ...novoItem, quantidade: 1 }];
    });
  };

  const removerDoCarrinho = (id: string) => {
    setCart((itemsAtuais) =>
      itemsAtuais
        .map((item) => (item.id === id ? { ...item, quantidade: item.quantidade - 1 } : item))
        .filter((item) => item.quantidade > 0)
    );
  };

  const limparCarrinho = () => setCart([]);

  const valorTotal = cart.reduce((total, item) => total + item.preco * item.quantidade, 0);

  return (
    <CartContext.Provider value={{ cart, adicionarAoCarrinho, removerDoCarrinho, limparCarrinho, valorTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart deve ser usado dentro de um CartProvider');
  return context;
}