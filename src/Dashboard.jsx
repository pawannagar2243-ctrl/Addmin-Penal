import { useState,useEffect } from "react";
import axios from "axios";
function Dashboard() {
  const [sidebar, setSidebar] = useState(false);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);

  const fetchUsers = async () => {
    const res = await axios.get("https://flower-shop-3b6m.onrender.com/users");
    setUsers(res.data);
	console.log(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);
   const [filteredProducts, setFilteredProducts] = useState([]);
   const getProducts = async () => {
    const res = await axios.get("https://flower-shop-3b6m.onrender.com/productForm");
    setFilteredProducts(res.data);
  };

  useEffect(() => {
    getProducts();
  }, []);
  
  const fetchOrders = async () => {
    const res = await axios.get("https://flower-shop-3b6m.onrender.com/admin/orders");
    setOrders(res.data);
  };
   useEffect(() => {
    fetchOrders();
  }, []);
return (
<>
<div className="container-fluid">
      <div className="row">

       
        <div className="d-md-none bg-dark text-white p-2 d-flex justify-content-between align-items-center">
          <button className="btn btn-outline-light btn-sm" onClick={() => setSidebar(!sidebar)}> ☰</button>
          <span className="fw-bold">Admin Panel</span>
        </div>
       
        <div className="col-md-10 p-3">

        
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4>Dashboard</h4>
            <span className="fw-semibold">Welcome Admin</span>
          </div>

       
          <div className="row g-3 mb-4">
        
              <div className="col-6 col-md-3">
                <div className="card shadow-sm text-center">
                  <div className="card-body">
                    <h6 className="fw-bold">Product</h6>
                    <p className="fw-bold">{filteredProducts.length}</p>
                  </div>
                </div>
              </div>
			  <div className="col-6 col-md-3">
                <div className="card shadow-sm text-center">
                  <div className="card-body">
                    <h6 className="fw-bold">Orders</h6>
                    <p className="fw-bold">{orders.length}</p>
                  </div>
                </div>
              </div>
			  <div className="col-6 col-md-3">
                <div className="card shadow-sm text-center">
                  <div className="card-body">
                    <h6 className="fw-bold">Categories</h6>
                    <p className="fw-bold">{filteredProducts.length}</p>
                  </div>
                </div>
              </div>
			  <div className="col-6 col-md-3">
                <div className="card shadow-sm text-center">
                  <div className="card-body">
                    <h6 className="fw-bold">Users</h6>
                    <p className="fw-bold">{users.length}</p>
                  </div>
                </div>
              </div>
          </div>

        
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="mb-3">Recent Orders</h5>

              <div className="table-responsive">
                <table className="table table-bordered align-middle">
                  <thead className="table-dark">
                    <tr>
                      <th>#</th>
                      <th>User</th>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td>1</td>
                      <td>Rahul</td>
                      <td>Flower Bouquet</td>
                      <td>₹499</td>
                      <td>
                        <span className="badge bg-success">Delivered</span>
                      </td>
                    </tr>

                    <tr>
                      <td>2</td>
                      <td>Ankit</td>
                      <td>Rose Plant</td>
                      <td>₹299</td>
                      <td>
                        <span className="badge bg-warning text-dark">Pending</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
</>
);
}


export default Dashboard;
