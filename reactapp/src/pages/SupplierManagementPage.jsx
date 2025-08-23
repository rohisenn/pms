import React, { useEffect, useState } from 'react';
import { fetchSuppliers, addSupplier } from '../services/supplierService';
import Button from '../components/common/Button';

const SupplierManagementPage = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState({ name: '', contactPerson: '', email: '', phoneNumber: '' });

  useEffect(() => {
    fetchSuppliers().then(setSuppliers);
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    await addSupplier(form);
    fetchSuppliers().then(setSuppliers);
    setForm({ name: '', contactPerson: '', email: '', phoneNumber: '' });
  };

  return (
    <div>
      <h2>Supplier Management</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
        <input name="contactPerson" value={form.contactPerson} onChange={handleChange} placeholder="Contact Person" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
        <input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} placeholder="Phone Number" />
        <Button type="submit">Add Supplier</Button>
      </form>
      <ul>
        {suppliers.map(s => (
          <li key={s.id}>{s.name} ({s.contactPerson}) - {s.email} - {s.phoneNumber}</li>
        ))}
      </ul>
    </div>
  );
};

export default SupplierManagementPage;
