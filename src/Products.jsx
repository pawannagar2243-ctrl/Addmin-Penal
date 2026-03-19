import axios from "axios";
import { useEffect, useState } from "react";
import Toast from "./Toast";

function Products() {
  const [toast, setToast] = useState(null);
  const showToast = (message, type = "success") => setToast({ message, type });
  const [data, setData] = useState({
    ID: "",
    Category: "",
    Name: "",
    Price: "",
    discount: "",
    Stock: "",
  });

  const [image, setImage] = useState(null);
  const [products, setProducts] = useState([]);
  const [form, showForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const toggleForm = () => {
    showForm(!form);
    setEditId(null);
    setData({ ID: "", Category: "", Name: "", Price: "",discount:"", Stock: "" });
    setImage(null);
  };

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("ID", data.ID);
    formData.append("Category", data.Category);
    formData.append("Name", data.Name);
    formData.append("Price", data.Price);
    formData.append("discount", data.discount);
    formData.append("Stock", data.Stock);
    if (image) formData.append("Image", image);

    try {
      let res;

      if (editId) {
        res = await axios.put(
          `https://flower-shop-3b6m.onrender.com/productForm/${editId}`,
          formData
        );

        setProducts(products.map(p =>
          p._id === editId ? res.data : p
        ));
      } else {
        res = await axios.post(
          "https://flower-shop-3b6m.onrender.com/productForm",
          formData
        );

        setProducts([...products, res.data]);
      }

      showForm(false);
      setEditId(null);
      setData({ ID: "", Category: "", Name: "", Price: "",discount:"", Stock: "" });
      setImage(null);
	  showToast(editId ? "Product Updated ✅" : "Product Added ✅", "success");

    } catch (err) {
      console.log(err);
    }
  };

  const editProduct = (item) => {
    showForm(true);
    setEditId(item._id);
    setData({
      ID: item.ID,
      Category: item.Category,
      Name: item.Name,
      Price: item.Price,
      discount: item.discount,
      Stock: item.Stock
    });
  };

  const deleteProduct = async (id) => {
    await axios.delete(`https://flower-shop-3b6m.onrender.com/productForm/${id}`);
    setProducts(products.filter(p => p._id !== id));
	 showToast("Product Deleted Successfully 🗑️", "error");
  };

  useEffect(() => {
    axios.get("https://flower-shop-3b6m.onrender.com/productForm")
      .then(res => setProducts(res.data));
  }, []);

  const filteredProducts = products.filter(item =>
  (item.ID || "").toLowerCase().includes(search.toLowerCase()) ||
  (item.Name || "").toLowerCase().includes(search.toLowerCase()) ||
  (item.Category || "").toLowerCase().includes(search.toLowerCase()) ||
  item.Price?.toString().includes(search) ||
  item.Stock?.toString().includes(search)
);


  return (
    <>
    {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
   
      <h2>Products</h2>

      <input type="text"className="form-control mb-3"placeholder="Search product..."value={search}onChange={(e) => setSearch(e.target.value)}/>

      <button className="btn btn-primary mb-3" onClick={toggleForm}>
        {form ? "Close" : "Add Product"}
      </button>

      {form && (
        <form onSubmit={handleSubmit} className="mb-4" encType="multipart/form-data">

          <input className="form-control mb-2"name="ID"placeholder="Product ID"value={data.ID}onChange={handleChange}required/>

          <input className="form-control mb-2"name="Category"placeholder="Category Name"value={data.Category}onChange={handleChange}required/>

          <input className="form-control mb-2"name="Name"placeholder="Product Name"value={data.Name}onChange={handleChange}required/>

          <input className="form-control mb-2"type="file"accept="image/*"onChange={handleFileChange}required/>

          <input className="form-control mb-2"name="Price"type="number"placeholder="Price"value={data.Price}onChange={handleChange}required/>
		  
          <input className="form-control mb-2"name="discount"type="number"placeholder="discount"value={data.discount}onChange={handleChange}required/>

          <input className="form-control mb-2"name="Stock"type="number"placeholder="Stock"value={data.Stock}onChange={handleChange}required/>

          <button className="btn btn-success">{editId ? "Update" : "Save"}</button>
        </form>
      )}

      <table className="table table-bordered table-hover text-center align-middle">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Image</th>
            <th>Price</th>
            <th>Discount</th>
            <th>Stock</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredProducts.map(item => (
            <tr key={item._id}>
              <td>{item.ID}</td>
              <td>{item.Name}</td>
              <td>
                <img
                  src={`https://flower-shop-3b6m.onrender.com/uploads/${item.Image}`}
                  width="60"height="60"style={{ objectFit: "cover" }}/>
              </td>
              <td>₹{item.Price}</td>
              <td>₹{item.discount}</td>
              <td>{item.Stock}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2"onClick={() => editProduct(item)}>Edit</button>
                <button className="btn btn-sm btn-danger"onClick={() => deleteProduct(item._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default Products;
