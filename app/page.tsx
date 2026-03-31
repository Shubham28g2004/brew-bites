// Brew & Bites Cafe - Dark Theme (Next.js + Tailwind)

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-200">

      {/* Navbar */}
      <nav className="flex justify-between items-center p-4 bg-gray-900 shadow-lg">
        <h1 className="text-2xl font-bold text-yellow-400">Brew & Bites</h1>
        <div className="space-x-6 text-gray-300">
          <a href="#menu" className="hover:text-yellow-400">Menu</a>
          <a href="#about" className="hover:text-yellow-400">About</a>
          <a href="#contact" className="hover:text-yellow-400">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-b from-gray-900 to-gray-950">
        <h2 className="text-5xl font-bold mb-4 text-yellow-400">
          Brewed to Perfection ☕
        </h2>
        <p className="mb-6 text-gray-400 text-lg">
          Experience rich flavors and cozy vibes at Brew & Bites
        </p>
        <button className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">
          Order Now
        </button>
      </section>

      {/* Menu Section */}
      <section
        id="menu"
        className="p-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
      >
        {[
          { name: "Cappuccino", price: "₹120" },
          { name: "Latte", price: "₹140" },
          { name: "Cold Coffee", price: "₹150" },
          { name: "Sandwich", price: "₹180" },
          { name: "Burger", price: "₹200" },
          { name: "Brownie", price: "₹160" },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-gray-900 p-6 rounded-2xl shadow-xl hover:scale-105 transition"
          >
            <h3 className="text-xl font-semibold text-yellow-400">
              {item.name}
            </h3>
            <p className="text-gray-400 mt-2">Freshly prepared delight.</p>
            <p className="mt-3 font-bold">{item.price}</p>
            <button className="mt-4 bg-yellow-400 text-black px-4 py-2 rounded-lg hover:bg-yellow-300 transition">
              Add to Cart
            </button>
          </div>
        ))}
      </section>

      {/* About Section */}
      <section id="about" className="p-10 text-center bg-gray-900">
        <h2 className="text-3xl font-bold text-yellow-400 mb-4">
          About Us
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto">
          Brew & Bites is your go-to place for premium coffee, delicious snacks,
          and a relaxing ambiance. We blend taste with comfort to give you the
          perfect cafe experience.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="p-10 text-center">
        <h2 className="text-3xl font-bold text-yellow-400 mb-4">
          Contact Us
        </h2>
        <p className="text-gray-400">Email: brewbites@example.com</p>
        <p className="text-gray-400">Phone: +91 98765 43210</p>
      </section>

      {/* Footer */}
      <footer className="text-center p-4 bg-gray-900 text-gray-500">
        © 2026 Brew & Bites Cafe | Designed with ❤️
      </footer>
    </div>
  );
}