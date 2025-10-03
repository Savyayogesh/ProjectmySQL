import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function ProductPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");

  // GET all products
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/getAllProducts");
      setProducts(res.data.products);
    } catch {
      toast.error("Failed to fetch products");
    }
  };

  // GET all categories for select dropdown
  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/getAllCategories");
      setCategories(res.data.categories);
    } catch {
      toast.error("Failed to fetch categories");
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  // CREATE product
  const handleAdd = async () => {
    if (!name || !price || !categoryId) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      await axios.post("http://localhost:8000/api/createProduct", {
        name,
        price,
        description,
        categoryId,
      });
      toast.success("Product added");
      setName("");
      setPrice("");
      setDescription("");
      setCategoryId("");
      fetchProducts();
    } catch {
      toast.error("Failed to add product");
    }
  };

  // DELETE product
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/deleteProduct/${id}`);
      toast.success("Product deleted");
      fetchProducts();
    } catch {
      toast.error("Failed to delete product");
    }
  };

  return (
    <div>
      <h2>Products</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
          <option value="">Select Category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <button onClick={handleAdd}>Add Product</button>
      </div>

      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - ${p.price} - {p.description} - Category: {p.categoryName}{" "}
            <button onClick={() => handleDelete(p.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductPage;
