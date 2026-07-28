import { useState, useEffect } from "react";
import axios from "axios";

function Api() {
  const API_URL = "https://jsonplaceholder.typicode.com/users";
  const [data, setData] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    getUsers();
  }, []);

  // GET: Fetch users
  async function getUsers() {
    try {
      const response = await axios.get(API_URL);
      setData(response.data);
    } catch (error) {
      console.log("Error fetching users:", error);
    }
  }

  // POST: Add new user
  async function addUser(e) {
    e.preventDefault();
    if (!name || !email) {
      alert("Please enter both Name and Email.");
      return;
    }

    if (editingId) {
      // If editing an existing user
      await updateUser(editingId);
      return;
    }

    try {
      const response = await axios.post(API_URL, {
        name,
        email,
      });
      // JSONPlaceholder returns id: 11 for new item
      const newUser = { ...response.data, id: data.length ? Math.max(...data.map(u => u.id)) + 1 : 1 };
      setData([...data, newUser]);
      setName("");
      setEmail("");
      alert("User added successfully!");
    } catch (error) {
      console.log("Error adding user:", error);
      alert("Failed to add user.");
    }
  }

  // PUT: Update user
  async function updateUser(id) {
    try {
      await axios.put(`${API_URL}/${id}`, {
        name,
        email,
      });
      setData(data.map((user) => (user.id === id ? { ...user, name, email } : user)));
      setName("");
      setEmail("");
      setEditingId(null);
      alert("User updated successfully!");
    } catch (error) {
      console.log("Error updating user:", error);
      alert("Failed to update user.");
    }
  }

  const startEdit = (user) => {
    setEditingId(user.id);
    setName(user.name);
    setEmail(user.email);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setName("");
    setEmail("");
  };

  // DELETE: Delete user
  async function deleteUser(id) {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setData(data.filter((user) => user.id !== id));
      alert("User deleted successfully!");
    } catch (error) {
      console.log("Error deleting user:", error);
      alert("Failed to delete user.");
    }
  }

  return (
    <div style={{ margin: "20px", padding: "20px", border: "2px solid #4f46e5", borderRadius: "12px" }}>
      <h2>React API CRUD Operations (Axios) 🚀</h2>

      {/* Input Form */}
      <form onSubmit={addUser} style={{ marginBottom: "20px", display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
        <div>
          <label><b>Name: </b></label>
          <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
          />
        </div>
        <div>
          <label><b>Email: </b></label>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
          />
        </div>
        <button
          type="submit"
          style={{
            padding: "8px 16px",
            backgroundColor: editingId ? "#f59e0b" : "#22c55e",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          {editingId ? "Update User" : "Add User"}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={cancelEdit}
            style={{
              padding: "8px 16px",
              backgroundColor: "#6b7280",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            Cancel
          </button>
        )}
      </form>

      {/* Users Table */}
      <h3>User List (Fetched from API):</h3>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px" }}>
        <thead>
          <tr style={{ backgroundColor: "#374151", color: "white", textAlign: "left" }}>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>ID</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Name</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Email</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((user) => (
            <tr key={user.id} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={{ padding: "8px", border: "1px solid #ddd" }}>{user.id}</td>
              <td style={{ padding: "8px", border: "1px solid #ddd" }}>{user.name}</td>
              <td style={{ padding: "8px", border: "1px solid #ddd" }}>{user.email}</td>
              <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                <button
                  onClick={() => startEdit(user)}
                  style={{
                    marginRight: "8px",
                    padding: "5px 10px",
                    backgroundColor: "#3b82f6",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer"
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteUser(user.id)}
                  style={{
                    padding: "5px 10px",
                    backgroundColor: "#ef4444",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer"
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Api;
