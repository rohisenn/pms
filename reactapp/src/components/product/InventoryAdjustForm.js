
import React, { useState } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';
import { useProduct } from '../../context/ProductContext';

const InventoryAdjustForm = ({ onSubmit }) => {
  const { products } = useProduct();
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState(0);

  const handleSubmit = e => {
    e.preventDefault();
    if (productId) onSubmit(productId, Number(quantity));
  };

  return (
    <form onSubmit={handleSubmit} className="pm-inventory-adjust-form">
      <label>Product</label>
      <select value={productId} onChange={e => setProductId(e.target.value)} required>
        <option value="">Select Product</option>
        {products.map(p => (
          <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
        ))}
      </select>
      <Input label="Adjust Quantity" type="number" value={quantity} onChange={e => setQuantity(e.target.value)} required />
      <Button type="submit">Adjust</Button>
    </form>
  );
};

export default InventoryAdjustForm;
