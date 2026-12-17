
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, User, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        ShopEase<span>.</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>

        {user && user.role === "customer" && (
          <Link to="/my-orders">My Orders</Link>
        )}

        {user && user.role === "admin" && (
          <Link to="/admin">Admin Dashboard</Link>
        )}
      </div>

      <div className="nav-actions">
        {user ? (
          <>
            <span className="nav-user">
              <User size={17} />
              {user.name}
            </span>

            <button onClick={handleLogout} className="nav-logout">
              <LogOut size={17} />
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="nav-login">
            Login
          </Link>
        )}

        <Link to="/cart" className="nav-cart">
          <ShoppingCart size={20} />
          Cart
        </Link>
      </div>
    </nav>
  );
}
