import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "shamba-connect-cart";

function readStoredCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const api = useMemo(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const total = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);

    function addItem(product) {
      setItems((current) => {
        const existing = current.find((item) => item.id === product.id);
        const nextQty = (existing?.quantity || 0) + 1;
        if (nextQty > product.quantity) {
          return current;
        }
        if (existing) {
          return current.map((item) =>
            item.id === product.id
              ? { ...item, quantity: nextQty, stock: product.quantity, price: product.price }
              : item
          );
        }
        return [
          ...current,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            unit: product.unit,
            image: product.image,
            farmerName: product.farmer?.name || "",
            location: product.farmer?.location || "",
            stock: product.quantity,
            quantity: 1,
          },
        ];
      });
    }

    function setQuantity(id, quantity) {
      setItems((current) =>
        current
          .map((item) => {
            if (item.id !== id) return item;
            const capped = Math.min(Math.max(quantity, 0), item.stock || quantity);
            return { ...item, quantity: capped };
          })
          .filter((item) => item.quantity > 0)
      );
    }

    function removeItem(id) {
      setItems((current) => current.filter((item) => item.id !== id));
    }

    function clear() {
      setItems([]);
    }

    return { items, count, total, addItem, setQuantity, removeItem, clear };
  }, [items]);

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return value;
}
