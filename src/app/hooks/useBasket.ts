import { useEffect, useState } from "react";
import { CartItem } from "../../libs/types/search";

export default function useBasket() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem("zayn-cart");

      return savedCart
        ? JSON.parse(savedCart)
        : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "zayn-cart",
      JSON.stringify(cartItems),
    );
  }, [cartItems]);

  const onAdd = (item: CartItem) => {
    setCartItems((prev) => {
      const exist = prev.find(
        (cartItem) =>
          cartItem.productId === item.productId,
      );

      if (exist) {
        return prev.map((cartItem) =>
          cartItem.productId === item.productId
            ? {
                ...cartItem,
                quantity:
                  cartItem.quantity + item.quantity,
              }
            : cartItem,
        );
      }

      return [...prev, item];
    });
  };

  const onRemove = (item: CartItem) => {
    setCartItems((prev) =>
      prev
        .map((cartItem) =>
          cartItem.productId === item.productId
            ? {
                ...cartItem,
                quantity:
                  cartItem.quantity - 1,
              }
            : cartItem,
        )
        .filter(
          (cartItem) => cartItem.quantity > 0,
        ),
    );
  };

  const onDelete = (item: CartItem) => {
    setCartItems((prev) =>
      prev.filter(
        (cartItem) =>
          cartItem.productId !== item.productId,
      ),
    );
  };

  const onDeleteAll = () => {
    setCartItems([]);
  };

  return {
    cartItems,
    onAdd,
    onRemove,
    onDelete,
    onDeleteAll,
  };
}
