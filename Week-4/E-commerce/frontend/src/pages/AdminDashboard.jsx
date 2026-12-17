
import { useEffect, useState } from "react";
import { Package, ShoppingBag, IndianRupee } from "lucide-react";
import API from "../services/api";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      const [productResponse, orderResponse] = await Promise.all([
        API.get("/products"),
        API.get("/orders"),
      ]);

      setProducts(productResponse.data);
      setOrders(orderResponse.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateStatus = async (orderId, status) => {
    try {
      await API.put(`/orders/${orderId}/status`, { status });
      await fetchData();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to update order status.");
    }
  };

  if (loading) {
    return <p className="admin-message">Loading dashboard...</p>;
  }

  if (error) {
    return <p className="admin-message">{error}</p>;
  }

  const totalRevenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((sum, order) => sum + order.totalAmount, 0);

  return (
    <main className="admin-page">
      <div className="admin-heading">
        <span>ADMIN PANEL</span>
        <h1>Dashboard Overview</h1>
        <p>Manage your store and customer orders.</p>
      </div>

      <section className="admin-stats">
        <div className="admin-stat-card">
          <Package />
          <div>
            <p>Total Products</p>
            <h2>{products.length}</h2>
          </div>
        </div>

        <div className="admin-stat-card">
          <ShoppingBag />
          <div>
            <p>Total Orders</p>
            <h2>{orders.length}</h2>
          </div>
        </div>

        <div className="admin-stat-card">
          <IndianRupee />
          <div>
            <p>Order Revenue</p>
            <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
          </div>
        </div>
      </section>

      <section className="admin-orders">
        <h2>Recent Orders</h2>

        {orders.length === 0 ? (
          <p className="admin-message">No orders received yet.</p>
        ) : (
          <div className="admin-table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Update Status</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>#{order._id.slice(-8).toUpperCase()}</td>
                    <td>{order.user?.name || "Customer"}</td>
                    <td>₹{order.totalAmount.toLocaleString("en-IN")}</td>
                    <td>{order.status}</td>
                    <td>
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateStatus(order._id, e.target.value)
                        }
                      >
                        {[
                          "Pending",
                          "Processing",
                          "Shipped",
                          "Delivered",
                          "Cancelled",
                        ].map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
