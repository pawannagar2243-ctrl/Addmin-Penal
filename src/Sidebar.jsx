import { Link } from "react-router-dom";
function Sidebar() {
return (
   <div className="bg-dark text-white min-vh-100 p-3" style={{ width: "220px" }}>
      <h4>Admin Panel</h4>
       <ul className="nav flex-column mt-4" style={{ listStyleType: "disc", paddingLeft: "20px" }}>
          <li className="nav-item"><Link className="nav-link text-white" to="/">Dashboard</Link></li>
		  <li className="nav-item"><Link className="nav-link text-white" to="/User">User</Link></li>
          <li className="nav-item"><Link className="nav-link text-white" to="/products">Products</Link></li>
          <li className="nav-item"><Link className="nav-link text-white" to="/categories">Categories</Link></li>
          <li className="nav-item"><Link className="nav-link text-white" to="/orders">Orders</Link></li>
          <li className="nav-item"><Link className="nav-link text-danger" to="/login">Logout</Link></li>
        </ul>
    </div>
  );
}
export default Sidebar;