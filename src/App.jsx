import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";
import Products from "./Products";
import Categories from "./Categories";
import Orders from "./Orders";
import Login from "./Login";
import User from "./User";
import Signup from "./Signup";


function App() {
return (
		<BrowserRouter>
			<Routes>
			 <Route path="/login" element={<Login />} />
			<Route	path="/*"element={
			<div className="d-flex overflow-x-hidden">
			<Sidebar />
			 <div className="content  w-100">
			    <Routes>
					<Route path="/" element={<Dashboard />} />
					<Route path="/products" element={<Products />} />
					<Route path="/categories" element={<Categories />} />
					<Route path="/orders" element={<Orders />} />
					<Route path="/User" element={<User />} />
					<Route path="/Signup" element={<Signup />} />
			    </Routes>
			  </div>
			</div>
			}
			/>
			</Routes>
		</BrowserRouter>
);
}


export default App;