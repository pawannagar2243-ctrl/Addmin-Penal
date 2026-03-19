import { useEffect, useState } from "react";
import axios from "axios";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await axios.get("https://flower-shop-3b6m.onrender.com/admin/orders");
    setOrders(res.data);
  };

  const updateStatus = async (id, status) => {
    await axios.put(
      `https://flower-shop-3b6m.onrender.com/admin/order-status/${id}`,
      { status }
    );
    fetchOrders();
  };

  const deleteOrder = async (id) => {
    if (!window.confirm("Are you sure you want to delete this order?")) {
      return;
    }

    await axios.delete(`https://flower-shop-3b6m.onrender.com/admin/order/${id}`);
    fetchOrders();
  };

  // ✅ NEW: Return Approve / Reject Function
  const handleReturnAction = async (orderId, productId, action) => {
    await axios.put("https://flower-shop-3b6m.onrender.com/admin/return-action", {
      orderId,
      productId,
      action,
    });
    fetchOrders();
  };

  return (
    <>
      <div className="container my-5">
        <h3 className="mb-4">📦 Orders List</h3>

        {orders.length === 0 && <p>No orders found</p>}

        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <thead className="table-dark">
		  <tr>
			<th>#</th>
			<th>Customer</th>
			<th>Phone</th>
			<th>Address</th>
			<th>Products</th>
			<th>Products Qty</th>
			<th>Total</th>
			<th>Date</th>
			<th>Status</th>
			<th>Return</th>
			<th>Change</th>
			<th>paymentStatus</th>
			<th>paymentMethod</th>
			<th>Action</th>
		  </tr>
		</thead>


            <tbody>
              {orders.map((order, index) => (
                <tr key={order._id}>
                  <td>{index + 1}</td>

                  <td>
                    <strong>{order.name}</strong>
                  </td>

                  <td>{order.phone}</td>

                  <td style={{ maxWidth: "200px" }}>
				  <span className="d-inline-block text-truncate w-100">
					{order.address}, {order.city} - {order.pincode}
				  </span>
				</td>

                  <td>
                    {order.products.map((p, i) => (
                      <div key={i}>{p.Name}</div>
                    ))}
                  </td>

                  <td>
                    {order.products.map((p, i) => (
                      <div key={i}>{p.qty}</div>
                    ))}
                  </td>

                  <td>
                    <strong>₹{order.total}</strong>
                  </td>

                  <td>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>

                  <td>
                    <span
                        className={`badge 
                          ${order.status === "Pending" && "bg-warning"}
                          ${order.status === "Shipped" && "bg-primary"}
                          ${order.status === "Delivered" && "bg-success"}
                          ${order.status === "Cancelled" && "bg-danger"}
                        `}
                      >
                        {order.status}
                      </span>
                  </td>

                  {/* ✅ NEW: Return Column */}
                  <td>
                    {order.products.map((p, i) => (
                      <div key={i} className="mb-1">
                        {p.returnStatus === "Requested" ? (
                          <>
                            <button
                              className="btn btn-sm btn-success me-1"
                              onClick={() =>
                                handleReturnAction(
                                  order._id,
                                  p._id,
                                  "Approved"
                                )
                              }
                            >
                              Approve
                            </button>

                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() =>
                                handleReturnAction(
                                  order._id,
                                  p._id,
                                  "Rejected"
                                )
                              }
                            >
                              Reject
                            </button>
                          </>
                        ) : p.returnStatus ? (
                          <span
                            className={`badge 
                              ${
                                p.returnStatus === "Approved" &&
                                "bg-success"
                              }
                              ${
                                p.returnStatus === "Rejected" &&
                                "bg-danger"
                              }
                            `}
                          >
                            {p.returnStatus}
                          </span>
                        ) : (
                          "-"
                        )}
                      </div>
                    ))}
                  </td>

                  <td>
                    <select
                      className="form-select"
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(order._id, e.target.value)
                      }
                    >
                      <option>Pending</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>

                    </select>
                  </td>

                  <td>{order.paymentStatus}</td>
                  <td>{order.paymentMethod}</td>

                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => deleteOrder(order._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default Orders;
