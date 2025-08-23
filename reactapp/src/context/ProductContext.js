
import React, { createContext, useState, useContext } from 'react';

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch products from backend
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      setError('Failed to fetch products');
    }
    setLoading(false);
  };

  // CRUD operations
  const addProduct = async (product) => {
    setLoading(true);
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
      });
      const data = await res.json();
      if (res.ok) setProducts([...products, data]);
      else setError(data.message || 'Add failed');
    } catch (err) {
      setError('Network error');
    }
    setLoading(false);
  };

  const updateProduct = async (id, updated) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      const data = await res.json();
      if (res.ok) setProducts(products.map(p => p.id === id ? data : p));
      else setError(data.message || 'Update failed');
    } catch (err) {
      setError('Network error');
    }
    setLoading(false);
  };

  const removeProduct = async (id) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok) setProducts(products.filter(p => p.id !== id));
      else setError('Delete failed');
    } catch (err) {
      setError('Network error');
    }
    setLoading(false);
  };

  // Supplier management
  const fetchSuppliers = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/suppliers');
      const data = await res.json();
      setSuppliers(data);
    } catch (err) {
      setError('Failed to fetch suppliers');
    }
    setLoading(false);
  };

  const addSupplier = async (supplier) => {
    setLoading(true);
    try {
      const res = await fetch('/api/suppliers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(supplier)
      });
      const data = await res.json();
      if (res.ok) setSuppliers([...suppliers, data]);
      else setError(data.message || 'Add supplier failed');
    } catch (err) {
      setError('Network error');
    }
    setLoading(false);
  };

  // Inventory tracking
  const fetchInventory = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/inventory');
      const data = await res.json();
      setInventory(data);
    } catch (err) {
      setError('Failed to fetch inventory');
    }
    setLoading(false);
  };

  const adjustInventory = async (id, amount) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/inventory/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount })
      });
      const data = await res.json();
      if (res.ok) setInventory(inventory.map(inv => inv.product_id === id ? data : inv));
      else setError(data.message || 'Adjust failed');
    } catch (err) {
      setError('Network error');
    }
    setLoading(false);
  };

  return (
    <ProductContext.Provider value={{
      products, suppliers, inventory,
      fetchProducts, addProduct, updateProduct, removeProduct,
      fetchSuppliers, addSupplier,
      fetchInventory, adjustInventory,
      loading, error
    }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProduct = () => useContext(ProductContext);
