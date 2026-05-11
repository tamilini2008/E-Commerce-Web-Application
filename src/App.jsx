import { useState } from "react";
import ProductCard from "./ProductCard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isCheckedOut, setIsCheckedOut] = useState(false);

  const products = [
    // SHOES (6)
    { id: 1, name: "Nike Air Max", price: 2999, category: "Shoes" },
    { id: 2, name: "Adidas Runner", price: 3499, category: "Shoes" },
    { id: 3, name: "Puma Sport", price: 2799, category: "Shoes" },
    { id: 4, name: "Reebok Classic", price: 2599, category: "Shoes" },
    { id: 5, name: "Nike Zoom", price: 3999, category: "Shoes" },
    { id: 6, name: "Street Sneakers", price: 1999, category: "Shoes" },

    // SNEAKERS (6)
    { id: 7, name: "Urban Sneaks", price: 2299, category: "Sneakers" },
    { id: 8, name: "White Classic", price: 2499, category: "Sneakers" },
    { id: 9, name: "Black Edition", price: 2799, category: "Sneakers" },
    { id: 10, name: "Sport Sneaks", price: 2999, category: "Sneakers" },
    { id: 11, name: "Air Sneakers", price: 3199, category: "Sneakers" },
    { id: 12, name: "Trendy Sneaks", price: 2899, category: "Sneakers" },

    // WATCHES (6)
    { id: 13, name: "Luxury Watch", price: 4999, category: "Watches" },
    { id: 14, name: "Smart Watch", price: 3999, category: "Watches" },
    { id: 15, name: "Gold Watch", price: 5999, category: "Watches" },
    { id: 16, name: "Classic Watch", price: 2999, category: "Watches" },
    { id: 17, name: "Sport Watch", price: 2599, category: "Watches" },
    { id: 18, name: "Digital Watch", price: 1999, category: "Watches" },

    // BAGS (6)
    { id: 19, name: "Hand Bag", price: 1999, category: "Bags" },
    { id: 20, name: "Travel Bag", price: 2299, category: "Bags" },
    { id: 21, name: "Leather Bag", price: 3499, category: "Bags" },
    { id: 22, name: "School Bag", price: 999, category: "Bags" },
    { id: 23, name: "Luxury Bag", price: 4999, category: "Bags" },
    { id: 24, name: "Mini Bag", price: 1499, category: "Bags" },

    // MAKEUP (6)
    { id: 25, name: "Lipstick Set", price: 799, category: "Makeup" },
    { id: 26, name: "Perfume", price: 1299, category: "Makeup" },
    { id: 27, name: "Makeup Kit", price: 1599, category: "Makeup" },
    { id: 28, name: "Foundation", price: 999, category: "Makeup" },
    { id: 29, name: "Lip Gloss", price: 699, category: "Makeup" },
    { id: 30, name: "Blush Kit", price: 899, category: "Makeup" },

    // ACCESSORIES (6)
    { id: 31, name: "Sunglasses", price: 999, category: "Accessories" },
    { id: 32, name: "Bracelet", price: 599, category: "Accessories" },
    { id: 33, name: "Ring Set", price: 499, category: "Accessories" },
    { id: 34, name: "Chain", price: 799, category: "Accessories" },
    { id: 35, name: "Cap", price: 399, category: "Accessories" },
    { id: 36, name: "Watch Band", price: 699, category: "Accessories" },
  ];

  const categories = ["All", "Shoes", "Sneakers", "Watches", "Bags", "Makeup", "Accessories"];

  const filtered =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  // 🛒 CART TOGGLE
  const toggleCart = (product) => {
    const exists = cart.find((p) => p.id === product.id);

    if (exists) {
      setCart(cart.filter((p) => p.id !== product.id));
    } else {
      setCart([...cart, product]);
    }
  };

  // ❤️ WISHLIST TOGGLE
  const toggleWishlist = (product) => {
    const exists = wishlist.find((p) => p.id === product.id);

    if (exists) {
      setWishlist(wishlist.filter((p) => p.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  // 💳 CHECKOUT SCREEN
  if (isCheckedOut) {
    return (
      <div style={styles.success}>
        <h1>🎉 Order Placed Successfully!</h1>
        <p>Thank you {username}</p>

        <button
          onClick={() => {
            setCart([]);
            setIsCheckedOut(false);
          }}
          style={styles.btn}
        >
          Back to Shopping
        </button>
      </div>
    );
  }

  // LOGIN PAGE
  if (!isLoggedIn) {
    return (
      <div style={styles.loginBg}>
        <div style={styles.loginCard}>
          <h1>Fashion Hub 👑</h1>

          <input
            placeholder="Enter name"
            onChange={(e) => setUsername(e.target.value)}
            style={styles.input}
          />

          <button onClick={() => setIsLoggedIn(true)} style={styles.btn}>
            Enter Store 🚀
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.bg}>
      <h1 style={styles.title}>Fashion Hub 👑</h1>

      <h3 style={{ color: "white", textAlign: "center" }}>
        Welcome {username}
      </h3>

      <p style={{ color: "white", textAlign: "center" }}>
        🛒 Cart: {cart.length} | ❤️ Wishlist: {wishlist.length}
      </p>

      {/* CHECKOUT BUTTON */}
      {cart.length > 0 && (
        <div style={{ textAlign: "center", margin: "10px" }}>
          <button
            onClick={() => setIsCheckedOut(true)}
            style={styles.checkoutBtn}
          >
            Checkout 💳
          </button>
        </div>
      )}

      {/* CATEGORY */}
      <div style={{ textAlign: "center" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={styles.catBtn}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* PRODUCTS */}
      <div style={styles.grid}>
        {filtered.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            toggleCart={() => toggleCart(p)}
            isInCart={cart.some((c) => c.id === p.id)}
            toggleWishlist={() => toggleWishlist(p)}
            isWishlisted={wishlist.some((w) => w.id === p.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;

/* STYLES */
const styles = {
  bg: { background: "#240046", minHeight: "100vh", padding: "20px" },

  title: { color: "#ffd60a", textAlign: "center" },

  grid: { display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" },

  catBtn: {
    margin: "5px",
    padding: "8px",
    borderRadius: "20px",
    border: "none",
  },

  loginBg: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg,#240046,#5a189a)",
  },

  loginCard: {
    background: "white",
    padding: "40px",
    borderRadius: "20px",
    textAlign: "center",
    width: "300px",
  },

  input: { padding: "10px", margin: "10px", width: "90%" },

  btn: {
    padding: "10px",
    background: "#7b2cbf",
    color: "white",
    border: "none",
    borderRadius: "10px",
  },

  checkoutBtn: {
    padding: "10px",
    background: "green",
    color: "white",
    border: "none",
    borderRadius: "10px",
  },

  success: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "#240046",
    color: "white",
  },
};