'use client';

import React, { createContext, useState, ReactNode, useMemo, useEffect, useCallback } from 'react';
import type { CartItem, MenuItem } from '@/types';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { db } from '@/lib/firebase';
import { doc, onSnapshot, setDoc, getDoc } from 'firebase/firestore';

interface OrderContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
  loading: boolean;
}

export const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth();

  const getCartRef = useCallback(() => {
    if (!user) return null;
    return doc(db, 'carts', user.uid);
  }, [user]);

  useEffect(() => {
    if (authLoading) {
        setLoading(true);
        return;
    };

    if (user) {
      setLoading(true);
      const cartRef = getCartRef();
      if (!cartRef) return;

      const unsubscribe = onSnapshot(cartRef, (doc) => {
        if (doc.exists()) {
          setCart(doc.data().items || []);
        } else {
          // If the user has no cart, create one, potentially with local items.
          setDoc(cartRef, { items: cart }).then(() => {
            setCart(cart); // Keep local cart or start fresh
          });
        }
        setLoading(false);
      }, (error) => {
        console.error("Firestore snapshot error:", error);
        setLoading(false);
      });

      return () => unsubscribe();
    } else {
      // User is not logged in, cart remains local.
      setCart([]); // Clear cart on logout
      setLoading(false);
    }
  }, [user, authLoading, getCartRef]);


  const updateFirestoreCart = async (newCart: CartItem[]) => {
    if (user) {
      const cartRef = getCartRef();
      if(cartRef) {
        await setDoc(cartRef, { items: newCart }, { merge: true });
      }
    }
  };

  const addToCart = (item: MenuItem) => {
    const newCart = ((prevCart) => {
        const existingItem = prevCart.find((cartItem) => cartItem.id === item.id);
        if (existingItem) {
          return prevCart.map((cartItem) =>
            cartItem.id === item.id
              ? { ...cartItem, quantity: cartItem.quantity + 1 }
              : cartItem
          );
        }
        return [...prevCart, { ...item, quantity: 1 }];
    })(cart);
    
    setCart(newCart);
    if (user) {
        updateFirestoreCart(newCart);
    }

    toast({
      title: "Added to order",
      description: `${item.name} is now in your order.`,
    })
  };

  const removeFromCart = (itemId: string) => {
    const newCart = cart.filter((item) => item.id !== itemId);
    setCart(newCart);
    if(user) {
        updateFirestoreCart(newCart);
    }
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    const newCart = cart.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
    );
    setCart(newCart);
    if(user) {
        updateFirestoreCart(newCart);
    }
  };

  const clearCart = () => {
    setCart([]);
    if(user) {
        updateFirestoreCart([]);
    }
  }

  const total = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }, [cart]);

  const itemCount = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  }, [cart]);


  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    total,
    itemCount,
    loading,
  };

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
};
