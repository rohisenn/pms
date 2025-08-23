import { post } from './api';

export const login = async (credentials) => post('/auth/login', credentials);
export const logout = async () => post('/auth/logout');
