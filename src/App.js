import React, { useEffect, useState } from "react";
import axios from "axios";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", age: "", email: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:5000/api/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleUpdate = async () => {
    if (editingId) {
      await axios.put(`http://localhost:5000/api/users/${editingId}`, form);
      fetchUsers();
      setEditingId(null);
      setForm({ name: "", age: "", email: "" });
    }
  };

  return (
    <div>
      <h1>MERN CRUD Application</h1>
      <UserForm fetchUsers={fetchUsers} />
      {editingId && (
        <div>
          <h2>Edit User</h2>
          <input
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="number"
            placeholder="Age"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
          />
          <input
            type="text"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <button onClick={handleUpdate}>Update</button>
        </div>
      )}
      <UserList users={users} fetchUsers={fetchUsers} setForm={setForm} setEditingId={setEditingId} />
    </div>
  );
}

export default App;
