
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import API from "../services/api";
import "./ManageProducts.css";

const emptyProduct = {
  name: "",
  description: "",
  price: "",
  category: "",
  image: "",
  stock: "",
};

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    try {
      const response = await API.get("/products");
      setProducts(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const openAddForm = () => {
    setForm(emptyProduct);
    setEditingId(null);
    setError("");
    setShowForm(true);
  };

  const openEditForm = (product) => {
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      image: product.image,
      stock: product.stock,
    });
    setEditingId(product._id);
    setError("");
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const productData = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      };

      if (editingId) {
        await API.put(`/products/${editingId}`, productData);
      } else {
        await API.post("/products", productData);
      }

      setShowForm(false);
      setForm(emptyProduct);
      setEditingId(null);
      await fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save product.");
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await API.delete(`/products/${id}`);
      await fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete product.");
    }
  };

  return (
    <main className="manage-products-page">
      <div className="manage-products-heading">
        <div>
          <span>ADMIN PANEL</span>
          <h1>Manage Products</h1>
          <p>Add, edit and organize your store products.</p>
        </div>

        <button onClick={openAddForm}>
          <Plus size={19} /> Add Product
        </button>
      </div>

      {error && <p className="manage-error">{error}</p>}

      {showForm && (
        <div className="product-form-card">
          <div className="product-form-heading">
            <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>
            <button
              type="button"
              className="close-form"
              onClick={() => setShowForm(false)}
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <label>Product Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              rows={3}
            />

            <div className="product-form-row">
              <div>
                <label>Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>Stock</label>
                <input
                  type="number"
                  name="stock"
                  min="0"
                  step="1"
                  value={form.stock}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <label>Category</label>
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Example: Electronics"
              required
            />

            <label>Image URL</label>
            <input
              type="url"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              required
            />

            <button type="submit" className="save-product-button">
              {editingId ? "Update Product" : "Save Product"}
            </button>
          </form>
        </div>
      )}

      <section className="manage-products-list">
        <h2>All Products ({products.length})</h2>

        {loading ? (
          <p>Loading products...</p>
        ) : products.length === 0 ? (
          <p>No products added yet.</p>
        ) : (
          <div className="manage-product-grid">
            {products.map((product) => (
              <article className="manage-product-card" key={product._id}>
                <img src={product.image} alt={product.name} />

                <div className="manage-product-info">
                  <span>{product.category}</span>
                  <h3>{product.name}</h3>
                  <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                  <p>Stock: {product.stock}</p>

                  <div className="manage-product-actions">
                    <button onClick={() => openEditForm(product)}>
                      <Pencil size={16} /> Edit
                    </button>

                    <button
                      className="delete-product-button"
                      onClick={() => deleteProduct(product._id)}
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
