import React from "react";
import axios from "axios";

export default function UserList({ users, fetchUsers, setForm, setEditingId }) {
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/users/${id}`);
    fetchUsers();
  };

  const handleEdit = (user) => {
    setForm(user);
    setEditingId(user._id);
  };

  return (
    <div>
      <h2>Users</h2>
      {users.length === 0 && <p>No users found.</p>}
      <table border="1" cellPadding="5">
        <thead>
          <tr><th>Name</th><th>Age</th><th>Email</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.age}</td>
              <td>{u.email}</td>
              <td>
                <button onClick={() => handleEdit(u)}>Edit</button>
                <button onClick={() => handleDelete(u._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
