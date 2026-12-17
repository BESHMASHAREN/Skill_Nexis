
import { useEffect, useState } from "react";
import { Package } from "lucide-react";
import API from "../services/api";
import "./MyOrders.css";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await API.get("/orders/my-orders");
        setOrders(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load your orders."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <p className="orders-message">Loading your orders...</p>;
  }

  if (error) {
    return <p className="orders-message">{error}</p>;
  }

  return (
    <main className="my-orders-page">
      <div className="orders-heading">
        <Package size={30} />
        <h1>My Orders</h1>
        <p>View and track your purchases.</p>
      </div>

      {orders.length === 0 ? (
        <div className="no-orders">
          <Package size={55} />
          <h2>No orders yet</h2>
          <p>Your placed orders will appear here.</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order._id}>
              <div className="order-top">
                <div>
                  <span>ORDER ID</span>
                  <h3>#{order._id.slice(-8).toUpperCase()}</h3>
                </div>

                <span className={`order-status ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>

              <div className="order-products">
                {order.items.map((item, index) => (
                  <div className="order-product" key={index}>
                    <span>{item.name} × {item.quantity}</span>
                    <strong>
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="order-bottom">
                <span>
                  Ordered on {new Date(order.createdAt).toLocaleDateString("en-IN")}
                </span>
                <strong>
                  Total: ₹{order.totalAmount.toLocaleString("en-IN")}
                </strong>
              </div>

              <p className="order-address">
                Delivery address: {order.shippingAddress}
              </p>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
