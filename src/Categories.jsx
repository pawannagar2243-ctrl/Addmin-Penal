import axios from "axios";
import { useEffect, useState } from "react";

function Category() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState(""); 
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    ID: "",
    Categories: "",
    Name: "",
    Price: "",
    Stock: "",
  });
  const [image, setImage] = useState(null);

  const getProducts = async () => {
    const res = await axios.get("https://flower-shop-3b6m.onrender.com/productForm");
    setProducts(res.data);
  };

  useEffect(() => {
    getProducts();
  }, []);

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await axios.delete(`https://flower-shop-3b6m.onrender.com/productForm/${id}`);
    getProducts();
  };

  const handleEdit = (item) => {
    setEditId(item._id);
    setForm({
      ID: item.ID,
      Categories: item.Categories,
      Name: item.Name,
      Price: item.Price,
      Stock: item.Stock,
    });
    setImage(null);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  const updateProduct = async () => {
    const formData = new FormData();
    formData.append("ID", form.ID);
    formData.append("Category", form.Category);
    formData.append("Name", form.Name);
    formData.append("Price", form.Price);
    formData.append("Stock", form.Stock);
    if (image) formData.append("Image", image);

    await axios.put(
      `https://flower-shop-3b6m.onrender.com/productForm/${editId}`,
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );

    setEditId(null);
    setForm({ ID: "", Name: "", Price: "", Stock: "" });
    setImage(null);
    getProducts();
  };

  const filteredProducts = products.filter((item) =>
    item.Name.toLowerCase().includes(search.toLowerCase()) ||
    item.Price.toString().includes(search) ||
    item.Stock.toString().includes(search)
  );

  return (
    <div className="container-fluid py-4 bg-light min-vh-100">
      <div className="card shadow border-0">
        <div className="card-body">

          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="fw-bold m-0">Product Categories</h4>

            <input type="text"className="form-control w-25" placeholder="Search product..."value={search}onChange={(e) => setSearch(e.target.value)}/>
          </div>

          {editId && (
            <div className="card mb-4 border-primary">
              <div className="card-body">
                <h5 className="mb-3">Edit Product</h5>

                <input className="form-control mb-2" name="ID" value={form.ID} onChange={handleChange} placeholder="Product ID"required />
				
				<input className="form-control mb-2"name="Category"value={form.Category}onChange={handleChange}placeholder="Category Name"required/>


                <input className="form-control mb-2" name="Name" value={form.Name} onChange={handleChange} placeholder="Product Name" required/>

                <input className="form-control mb-2" name="Price" type="number" value={form.Price} onChange={handleChange} placeholder="Price"required />

                <input className="form-control mb-2" name="Stock" type="number" value={form.Stock} onChange={handleChange} placeholder="Stock" required/>

                <input className="form-control mb-3" type="file" accept="image/*" onChange={handleFileChange} required/>

                <button className="btn btn-success me-2" onClick={updateProduct}>Update</button>
                <button className="btn btn-secondary" onClick={() => setEditId(null)}>Cancel</button>
              </div>
            </div>
          )}

          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle text-center">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Image</th>
                  <th>Category Name</th>
                  <th>Product Name</th>
                  <th>Price</th>
                  <th>Discount</th>
                  <th>Stock</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((item, index) => (
                    <tr key={item._id}>
                      <td>{index + 1}</td>

                      <td>
                        {item.Image ? (
                          <img
                            src={`https://flower-shop-3b6m.onrender.com/uploads/${item.Image}`}
                            width="60"
                            height="60"
                            style={{ objectFit: "cover", borderRadius: "8px" }}
                            alt=""
                          />
                        ) : (
                          "No Image"
                        )}
                      </td>

                      <td className="fw-semibold">{item.Category}</td>
                      <td className="fw-semibold">{item.Name}</td>
                      <td>₹ {item.Price}</td>
                      <td>₹ {item.discount}</td>

                      <td>{item.Stock}</td>

                      <td>
                        <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(item)}>Edit</button>
                        <button className="btn btn-sm btn-danger" onClick={() => deleteProduct(item._id)}>Delete</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-muted">
                      No product found
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Category;
