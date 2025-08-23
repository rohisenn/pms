import { get, post, put, del } from './api';

export const fetchProducts = async () => get('/products');
export const addProduct = async (product) => post('/products', product);
export const updateProduct = async (id, product) => put(`/products/${id}`, product);
export const deleteProduct = async (id) => del(`/products/${id}`);
