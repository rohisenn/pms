import React, { useEffect, useState } from 'react';
import ProductList from '../components/product/ProductList';
import ProductForm from '../components/product/ProductForm';
import Button from '../components/common/Button';
import { useProduct } from '../context/ProductContext';

const ProductCatalogPage = () => {
  const { products, fetchProducts, addProduct, updateProduct, removeProduct } = useProduct();
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleAdd = (data) => {
    addProduct(data);
    setShowForm(false);
  };

  const handleEdit = (product) => {
    setEditProduct(product);
    setShowForm(true);
  };

  const handleUpdate = (data) => {
    updateProduct(editProduct.id, data);
    setEditProduct(null);
    setShowForm(false);
  };

  const handleDelete = (id) => {
    removeProduct(id);
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="pm-product-catalog">
      <h2>Product Catalog</h2>
      <input
        type="text"
        placeholder="Search by name or SKU"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <Button onClick={() => { setShowForm(true); setEditProduct(null); }}>
        Register New Product
      </Button>
      {showForm && (
        <ProductForm
          onSubmit={editProduct ? handleUpdate : handleAdd}
          initialData={editProduct || {}}
        />
      )}
      <ProductList
        products={filteredProducts}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default ProductCatalogPage;