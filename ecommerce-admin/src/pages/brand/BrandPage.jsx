import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function BrandPage() {
  const [brands, setBrands] = useState([]);
  const [name, setName] = useState("");

  // GET all brands
  const fetchBrands = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/getAllBrands");
      setBrands(res.data.brands);
    } catch {
      toast.error("Failed to fetch brands");
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  // CREATE brand
  const handleAdd = async () => {
    try {
      await axios.post("http://localhost:8000/api/createBrand", { name });
      toast.success("Brand added");
      setName("");
      fetchBrands();
    } catch {
      toast.error("Failed to add brand");
    }
  };

  // DELETE brand
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/deleteBrand/${id}`);
      toast.success("Brand deleted");
      fetchBrands();
    } catch {
      toast.error("Failed to delete brand");
    }
  };

  return (
    <div>
      <h2>Brands</h2>
      <input
        type="text"
        placeholder="Brand Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleAdd}>Add Brand</button>

      <ul>
        {brands.map((b) => (
          <li key={b.id}>
            {b.name} 
            <button onClick={() => handleDelete(b.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BrandPage;