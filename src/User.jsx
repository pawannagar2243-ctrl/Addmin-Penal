import axios from "axios";
import { useEffect, useState } from "react";

function User() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const res = await axios.get("https://flower-shop-3b6m.onrender.com/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    if (!window.confirm("Delete user?")) return;
    await axios.delete(`https://flower-shop-3b6m.onrender.com/users/${id}`);
    fetchUsers();
  };

  const toggleUser = async (id) => {
    try {
      const res = await axios.put(
        `https://flower-shop-3b6m.onrender.com/toggleUsers/${id}`
      );

      setUsers((prev) =>
        prev.map((u) =>
          u._id === id ? { ...u, isActive: res.data.isActive } : u
        )
      );
    } catch (err) {
      console.log("Error", err);
    }
  };

  return (
    <div className="container-fluid my-5 px-4">
      <div className="card shadow border-0">
        <div className="card-body">

          <div className="d-flex justify-content-between mb-4">
            <h4 className="fw-bold">User List</h4>
            <span className="fw-bold">Total Users: {users.length}</span>
          </div>

          <div className="table-responsive">
            <table className="table table-bordered table-hover text-center align-middle">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>User Image</th>
                  <th>Username</th>
                  <th>Mobile Number</th>
                  <th>Email</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan="6">No Users Found</td>
                  </tr>
                ) : (
                  users.map((item, index) => (
                    <tr key={item._id}>
                      <td>{index + 1}</td>

                      <td>
                        {item.image ? (
                          <img
                            src={`https://flower-shop-3b6m.onrender.com/uploads/${item.image}`}
                            width="50"
                            height="50"
                            style={{ objectFit: "cover", borderRadius: "50%" }}
                            alt="user"
                          />
                        ) : (
                          "No Image"
                        )}
                      </td>

                      <td>{item.username}</td>
                      <td>{item.Number}</td>
                      <td>{item.email}</td>
                      <td>
                        <button
                          className={`btn btn-sm me-2 ${
                            item.isActive ? "btn-danger" : "btn-success"
                          }`}
                          onClick={() => toggleUser(item._id)}
                        >
                          {item.isActive ? "Disable" : "Enable"}
                        </button>

                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => deleteUser(item._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>

            </table>
          </div>

        </div>
      </div>
    </div>
  );
}

export default User;
