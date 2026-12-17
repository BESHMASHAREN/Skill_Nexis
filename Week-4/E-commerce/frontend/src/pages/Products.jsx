
import { useEffect, useState } from "react";
import { Search, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Products.css";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");
        setProducts(response.data);
      } catch (error) {
        console.error("Unable to load products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="products-page">
      <div className="products-heading">
        <span>OUR COLLECTION</span>
        <h1>Explore Products</h1>
        <p>Discover something special for yourself.</p>
      </div>

      <div className="products-toolbar">
        <div className="product-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="products-message">Loading products...</p>
      ) : filteredProducts.length === 0 ? (
        <p className="products-message">No products found.</p>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product._id}>
              <Link to={`/products/${product._id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                />
              </Link>

              <div className="product-card-info">
                <span>{product.category}</span>
                <h3>{product.name}</h3>
                <p className="product-price">
                  ₹{product.price.toLocaleString("en-IN")}
                </p>

                <Link
                  to={`/products/${product._id}`}
                  className="product-view-button"
                >
                  <ShoppingCart size={17} />
                  View Product
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
