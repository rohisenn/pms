
import React, { useState, useEffect } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';
import { useProduct } from '../../context/ProductContext';

const ProductForm = ({ onSubmit, initialData = {} }) => {
  const [form, setForm] = useState({
    name: '',
    sku: '',
    category: '',
    supplier_id: '',
    price: '',
    description: '',
    image: null,
    ...initialData
  });
  const { suppliers, fetchSuppliers } = useProduct();

  useEffect(() => {
    fetchSuppliers();
  }, [fetchSuppliers]);

  const handleChange = e => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setForm({ ...form, image: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = e => {
    e.preventDefault();
    // Prepare form data for image upload
    const data = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value !== null) data.append(key, value);
    });
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit} className="pm-product-form" encType="multipart/form-data">
      <Input label="Name" name="name" value={form.name} onChange={handleChange} required />
      <Input label="SKU" name="sku" value={form.sku} onChange={handleChange} required />
      <Input label="Category" name="category" value={form.category} onChange={handleChange} required />
      <label>Supplier</label>
      <select name="supplier_id" value={form.supplier_id} onChange={handleChange} required>
        <option value="">Select Supplier</option>
        {suppliers.map(s => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>
      <Input label="Price" name="price" type="number" value={form.price} onChange={handleChange} required />
      <label>Description</label>
      <textarea name="description" value={form.description} onChange={handleChange} required />
      <label>Image</label>
      <input type="file" name="image" accept="image/*" onChange={handleChange} />
      <Button type="submit">Save</Button>
    </form>
  );
};

export default ProductForm;
