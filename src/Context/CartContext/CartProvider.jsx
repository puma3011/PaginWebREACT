import { useState } from "react";
import { CartContext } from "./CartContext";

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const exists = (id) => {
    const exist = cart.some((p) => p.id === id);
    return exist;
  };

  const addItem = (item) => {
    if (exists(item.id)) {
      const updatedCart = cart.map((prod) => {
        if (prod.id === item.id) {
          return { ...prod, quantity: prod.quantity + item.quantity };
        } else {
          return prod;
        }
      });
      setCart(updatedCart);
      alert(`Actualizando cantidad de ${item.nombre} en el carrito`);
    } else {
      setCart([...cart, item]);

      alert(`Agregando ${item.nombre} al carrito`);
    }
  };

  const deleteItem = (id) => {
    const filtered = cart.filter((p) => p.id !== id);
    setCart(filtered);
    alert(`Eliminando producto del carrito`);
  };

  const clearCart = () => {
    setCart([]);
  };

  const getTotalItems = () => {
    const getTotalItems = cart.reduce((acc, p) => acc + p.quantity, 0);
    return getTotalItems;
  };

  const total = () => {
    const total = cart.reduce(
      (acc, prod) => acc + Number(prod.price) * Number(prod.quantity),
      0
    );

    return Math.round(total * 100) / 100;
  };

  const checkout = () => {
    const ok = confirm("Desea finalizar la compra?");
    if (ok) {
      alert("Gracias por su compra");
      clearCart();
    }
  };

  const values = {
    cart,
    addItem,
    clearCart,
    getTotalItems,
    deleteItem,
    total,
    checkout,
  };

  return <CartContext.Provider value={values}>{children}</CartContext.Provider>;
};
