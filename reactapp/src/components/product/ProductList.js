
import React from 'react';
import Table from '../common/Table';
import Button from '../common/Button';

const ProductList = ({ products, onEdit, onDelete }) => {
  const columns = [
    { key: 'sku', label: 'SKU' },
    { key: 'name', label: 'Name' },
    { key: 'category', label: 'Category' },
    { key: 'supplier', label: 'Supplier' },
    { key: 'price', label: 'Price' },
    { key: 'stock_level', label: 'Stock' },
    { key: 'actions', label: 'Actions' }
  ];

  const data = products.map(p => ({
    ...p,
    supplier: p.supplier?.name || '',
    actions: (
      <>
        <Button onClick={() => onEdit(p)}>Edit</Button>
        <Button onClick={() => onDelete(p.id)} className="pm-btn-danger">Delete</Button>
      </>
    )
  }));

  return <Table columns={columns} data={data} />;
};

export default ProductList;
