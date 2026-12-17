
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, ShoppingBag } from "lucide-react";
import API from "../services/api";
import "./Checkout.css";

export default function Checkout() {
  const navigate = useNavigate();

  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const [shippingAddress, setShippingAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = async (e) => {
    e.preventDefault();
    setError("");

    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setLoading(true);

    try {
      await API.post("/orders", {
        items: cart.map((item) => ({
          product: item._id,
          quantity: item.quantity,
        })),
        shippingAddress,
      });

      localStorage.removeItem("cart");
      alert("Order placed successfully!");
      navigate("/my-orders");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to place order."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="checkout-page">
      <div className="checkout-heading">
        <ShoppingBag size={30} />
        <h1>Checkout</h1>
        <p>Complete your order details.</p>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={placeOrder}>
          <h2><MapPin size={20} /> Shipping Address</h2>

          {error && <p className="checkout-error">{error}</p>}

          <label>Enter your delivery address</label>

          <textarea
            value={shippingAddress}
            onChange={(e) => setShippingAddress(e.target.value)}
            placeholder="House number, street, city, state, PIN code..."
            rows={5}
            required
          />

          <button type="submit" disabled={loading || cart.length === 0}>
            {loading ? "Placing Order..." : "Place Order"}
          </button>

          <p className="checkout-note">
            Demo checkout only. No real payment will be collected.
          </p>
        </form>

        <div className="checkout-summary">
          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div className="checkout-item" key={item._id}>
              <span>{item.name} × {item.quantity}</span>
              <strong>
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </strong>
            </div>
          ))}

          <div className="checkout-total">
            <span>Total Amount</span>
            <strong>₹{total.toLocaleString("en-IN")}</strong>
          </div>
        </div>
      </div>
    </main>
  );
}
