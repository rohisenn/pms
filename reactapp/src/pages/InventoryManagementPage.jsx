import React, { useEffect } from 'react';
import { useProduct } from '../context/ProductContext';
import InventoryAdjustForm from '../components/product/InventoryAdjustForm';

const InventoryManagementPage = () => {
  const { inventory, fetchInventory, adjustInventory, products } = useProduct();

  useEffect(() => {
    fetchInventory();
  }, [fetchInventory]);

  const handleAdjust = (productId, amount) => {
    adjustInventory(productId, amount);
  };

  return (
    <div className="pm-inventory-management">
      <h2>Inventory Management</h2>
      <table className="pm-table">
        <thead>
          <tr>
            <th>SKU</th>
            <th>Name</th>
            <th>Stock Level</th>
            <th>Min Stock Level</th>
          </tr>
        </thead>
        <tbody>
          {inventory.map(inv => {
            const product = products.find(p => p.id === inv.product_id) || {};
            return (
              <tr key={inv.id}>
                <td>{product.sku}</td>
                <td>{product.name}</td>
                <td>{inv.stock_level}</td>
                <td>{inv.min_stock_level}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <InventoryAdjustForm onSubmit={handleAdjust} />
    </div>
  );
};

export default InventoryManagementPage;