
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import API from "../services/api";
import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await API.get(`/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.error("Unable to load product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item._id === product._id);

    if (existing) {
      existing.quantity = Math.min(
        existing.quantity + quantity,
        product.stock
      );
    } else {
      cart.push({ ...product, quantity });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart!");
  };

  if (loading) {
    return <p className="details-message">Loading product...</p>;
  }

  if (!product) {
    return <p className="details-message">Product not found.</p>;
  }

  return (
    <main className="product-details-page">
      <Link to="/products" className="back-link">
        <ArrowLeft size={18} /> Back to Products
      </Link>

      <div className="product-details-card">
        <div className="details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="details-content">
          <span className="details-category">{product.category}</span>

          <h1>{product.name}</h1>

          <p className="details-description">
            {product.description}
          </p>

          <h2>
            ₹{product.price.toLocaleString("en-IN")}
          </h2>

          <p className="details-stock">
            {product.stock > 0
              ? `${product.stock} items available`
              : "Out of stock"}
          </p>

          <div className="quantity-control">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            >
              -
            </button>

            <span>{quantity}</span>

            <button
              onClick={() =>
                setQuantity((q) => Math.min(product.stock, q + 1))
              }
              disabled={quantity >= product.stock}
            >
              +
            </button>
          </div>

          <button
            className="add-cart-button"
            onClick={addToCart}
            disabled={product.stock === 0}
          >
            <ShoppingCart size={19} />
            Add to Cart
          </button>
        </div>
      </div>
    </main>
  );
}
