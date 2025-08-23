import React, { useEffect, useState } from 'react';
import { fetchUsers, addUser } from '../services/userService';
import Button from '../components/common/Button';

const UserManagementPage = () => {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'EMPLOYEE' });

  useEffect(() => {
    fetchUsers().then(setUsers);
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    await addUser(form);
    fetchUsers().then(setUsers);
    setForm({ name: '', email: '', password: '', role: 'EMPLOYEE' });
  };

  return (
    <div>
      <h2>User Management</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
        <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" required />
        <select name="role" value={form.role} onChange={handleChange} required>
          <option value="EMPLOYEE">Employee</option>
          <option value="MANAGER">Manager</option>
          <option value="ADMIN">Admin</option>
        </select>
        <Button type="submit">Add User</Button>
      </form>
      <ul>
        {users.map(u => (
          <li key={u.id}>{u.name} ({u.email}) - {u.role}</li>
        ))}
      </ul>
    </div>
  );
};

export default UserManagementPage;
