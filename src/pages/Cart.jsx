import { useState, useEffect } from "react";
import { getCart, removeFromCart, clearCart } from "../utils/cart";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(getCart());
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      {cart.length === 0 ? (
        <p>No rooms in cart</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center border-b py-2"
            >
              <span>{item.name}</span>
              <span>₹{item.price}</span>

              <button
                onClick={() => {
                  removeFromCart(index);
                  setCart(getCart());
                }}
                className="text-red-500"
              >
                Remove
              </button>
            </div>
          ))}

          <h2 className="text-xl font-bold mt-4">
            Total: ₹{total}
          </h2>

          <button
            onClick={() => {
              clearCart();
              setCart([]);
              alert("Booking Confirmed 🎉");
            }}
            className="mt-4 bg-green-600 text-white px-6 py-2 rounded"
          >
            Checkout
          </button>
        </>
      )}
    </div>
  );
}
