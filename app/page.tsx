'use client';
import { useState } from "react";

interface Item {
  name: string;
  price: number;
  img: string;
  quantity: number;
}

export default function Home() {
  const [cart, setCart] = useState<Item[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const menuItems = [
    { name: "Cappuccino", price: 120, img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93" },
    { name: "Latte", price: 140, img: "https://images.unsplash.com/photo-1498804103079-a6351b050096" },
    { name: "Cold Coffee", price: 150, img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735" },
    { name: "Sandwich", price: 180, img: "https://images.unsplash.com/photo-1554433607-66b5efe9d304" },
    { name: "Burger", price: 200, img: "https://images.unsplash.com/photo-1550547660-d9450f859349" },
    { name: "Brownie", price: 160, img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c" }
  ];

  const addToCart = (item: any) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.name === item.name);
      if (existing) {
        return prev.map((i) =>
          i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const decreaseQty = (item: any) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.name === item.name ? { ...i, quantity: i.quantity - 1 } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleOrder = () => {
    alert("✅ Order placed successfully!");
    setCart([]);
    setCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">

      {/* HEADER */}
      <nav className="flex justify-between items-center px-8 py-4 border-b border-gray-800">
        <h1 className="text-2xl font-bold">☕ Brew & Bites</h1>
        <button onClick={() => setCartOpen(true)}>🛒 {cart.length}</button>
      </nav>

      {/* HERO */}
      <section className="h-[300px] flex flex-col justify-center items-center text-center">
        <h2 className="text-4xl font-bold mb-4">Delicious Food Delivered Fast</h2>
        <p className="text-gray-400 mb-6">Fresh coffee & snacks at your fingertips</p>
        <a href="#menu">
          <button className="bg-white text-black px-6 py-3 rounded-lg">
            Explore Menu
          </button>
        </a>
      </section>

      {/* MENU */}
      <div
        id="menu"
        className={`w-full px-8 pb-10 transition-all duration-300 ${cartOpen ? "pr-80" : ""}`}
      >
        <h2 className="text-2xl font-bold mb-6">Menu</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {menuItems.map((item) => {
            const cartItem = cart.find((i) => i.name === item.name);

            return (
              <div key={item.name} className="bg-gray-900 rounded-xl overflow-hidden">
                <img src={item.img} className="w-full h-40 object-cover" />

                <div className="p-4">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="text-gray-400">₹{item.price}</p>

                  {!cartItem ? (
                    <button
                      onClick={() => addToCart(item)}
                      className="mt-3 bg-white text-black px-4 py-2 rounded"
                    >
                      Add
                    </button>
                  ) : (
                    <div className="mt-3 flex items-center gap-3">
                      <button onClick={() => decreaseQty(item)} className="bg-gray-700 px-3">-</button>
                      <span>{cartItem.quantity}</span>
                      <button onClick={() => addToCart(item)} className="bg-gray-700 px-3">+</button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CART */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-gray-900 p-6 transform transition-transform duration-300 ${cartOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <button
          onClick={() => setCartOpen(false)}
          className="absolute top-4 right-4 text-xl"
        >
          ✕
        </button>

        <h2 className="text-xl mb-6">Your Cart</h2>

        {cart.length === 0 ? (
          <p className="text-gray-500">Cart is empty</p>
        ) : (
          <div className="space-y-2">
            {cart.map((item) => (
              <div key={item.name} className="flex justify-between">
                <span>{item.name} x {item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 border-t pt-4">
          <div className="flex justify-between">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          <button
            onClick={handleOrder}
            className="mt-4 w-full bg-green-500 py-2 rounded"
          >
            Order Now
          </button>
        </div>
      </div>

      {/* ABOUT */}
      <section className="mt-10 px-6 py-8 bg-gray-900 text-center">
        <h2 className="text-2xl font-bold mb-2">About Us</h2>
        <p className="text-gray-400">We serve fresh coffee and delicious snacks with love.</p>
        <p className="mt-2">📞 +91 21292 12921</p>
      </section>

      <footer className="text-center py-4 border-t border-gray-800 text-gray-500">
        © 2026 Brew & Bites
      </footer>
    </div>
  );
}