import { get, post } from './api';

export const fetchSuppliers = async () => get('/suppliers');
export const addSupplier = async (supplier) => post('/suppliers', supplier);
