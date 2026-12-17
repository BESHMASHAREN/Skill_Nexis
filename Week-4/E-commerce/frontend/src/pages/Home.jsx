
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Headphones,
  ShoppingBag,
} from "lucide-react";
import "./Home.css";

export default function Home() {
  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">WELCOME TO SHopease</span>

          <h1>
            Shopping made
            <span> simple & joyful.</span>
          </h1>

          <p>
            Discover products you love, enjoy great prices,
            and make every shopping experience special.
          </p>

          <Link to="/products" className="hero-button">
            Explore Products <ArrowRight size={19} />
          </Link>

          <div className="hero-stats">
            <div>
              <h3>Quality</h3>
              <p>Products</p>
            </div>
            <div>
              <h3>Easy</h3>
              <p>Shopping</p>
            </div>
            <div>
              <h3>Secure</h3>
              <p>Checkout</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
            alt="Modern shopping store"
          />
          <div className="hero-image-card">
            <ShoppingBag size={22} />
            <div>
              <strong>Happy Shopping!</strong>
              <p>Find something you love.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="benefits-section">
        <div className="benefit-card">
          <Truck />
          <h3>Fast Delivery</h3>
          <p>Convenient delivery for your orders.</p>
        </div>

        <div className="benefit-card">
          <ShieldCheck />
          <h3>Secure Shopping</h3>
          <p>Your shopping experience matters.</p>
        </div>

        <div className="benefit-card">
          <Headphones />
          <h3>Customer Support</h3>
          <p>We're here to help with your queries.</p>
        </div>
      </section>

      <section className="home-cta">
        <h2>Ready to find your next favourite?</h2>
        <p>Explore our collection and start shopping today.</p>
        <Link to="/products" className="hero-button">
          Shop Now <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}
