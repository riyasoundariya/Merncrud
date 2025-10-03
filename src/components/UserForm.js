import React, { useState } from "react";
import axios from "axios";

export default function UserForm({ fetchUsers }) {
  const [form, setForm] = useState({ name: "", age: "", email: "" });
  const [error, setError] = useState("");

  const validate = () => {
    if (!/^[A-Za-z]+$/.test(form.name)) {
      return "Name must contain only alphabets.";
    }
    if (!/^[0-9]+$/.test(form.age) || form.age < 1 || form.age > 120) {
      return "Age must be between 1 and 120.";
    }
    if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(form.email)) {
      return "Email must be a valid Gmail address.";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    try {
      await axios.post("http://localhost:5000/api/users", form);
      fetchUsers();
      setForm({ name: "", age: "", email: "" });
      setError("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input
        type="text"
        placeholder="Enter Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        type="number"
        placeholder="Enter Age"
        value={form.age}
        onChange={(e) => setForm({ ...form, age: e.target.value })}
      />
      <input
        type="text"
        placeholder="Enter Gmail"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <button type="submit">Add User</button>
    </form>
  );
}
