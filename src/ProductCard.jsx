function ProductCard({
  product,
  toggleCart,
  isInCart,
  toggleWishlist,
  isWishlisted,
}) {
  return (
    <div style={styles.card}>
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>

      <button onClick={toggleCart} style={styles.cart}>
        {isInCart ? "Remove 🛒" : "Add 🛒"}
      </button>

      <button onClick={toggleWishlist} style={styles.wish}>
        {isWishlisted ? "❤️" : "🤍"}
      </button>
    </div>
  );
}

export default ProductCard;

const styles = {
  card: {
    background: "white",
    padding: "15px",
    borderRadius: "15px",
    width: "200px",
    textAlign: "center",
  },

  cart: {
    margin: "5px",
    background: "#38b000",
    color: "white",
    border: "none",
    padding: "6px",
    borderRadius: "8px",
  },

  wish: {
    margin: "5px",
    background: "#ffbe0b",
    border: "none",
    padding: "6px",
    borderRadius: "8px",
    fontSize: "16px",
  },
};