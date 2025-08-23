import axios from 'axios';

const API_URL = 'http://localhost:8080/api/products';

// Create an Axios instance to automatically include the auth header
const api = axios.create();

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        // As per the SRS, the JWT must be in the Authorization header [cite: 105]
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

/**
 * Fetches a list of all products.
 * @returns {Promise<Array>} A list of products.
 */
export const getAllProducts = async () => {
    // Endpoint to retrieve all products 
    const response = await api.get(API_URL);
    return response.data;
};

/**
 * Fetches details for a specific product by its ID.
 * @param {number} id The product ID.
 * @returns {Promise<Object>} The product object.
 */
export const getProductById = async (id) => {
    // Endpoint to retrieve a single product 
    const response = await api.get(`${API_URL}/${id}`);
    return response.data;
};

/**
 * Creates a new product.
 * @param {Object} productData The data for the new product.
 * @returns {Promise<Object>} The newly created product.
 */
export const createProduct = async (productData) => {
    // Endpoint to register a new product 
    const response = await api.post(API_URL, productData);
    return response.data;
};

// Add other functions like updateProduct and deleteProduct here