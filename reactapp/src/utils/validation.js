// Simple validation utility
export const validateProduct = (product) => {
  if (!product.name || product.name.length < 2) return 'Name is required.';
  if (product.price == null || product.price < 0) return 'Price must be positive.';
  if (product.stock == null || product.stock < 0) return 'Stock must be positive.';
  return null;
};

export const validateSupplier = (supplier) => {
  if (!supplier.name) return 'Supplier name is required.';
  return null;
};
