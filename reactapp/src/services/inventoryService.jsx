import { get, post } from './api';

export const fetchInventory = async () => get('/inventory');
export const adjustInventory = async (id, quantity) => post(`/inventory/${id}/adjust`, { quantity });
