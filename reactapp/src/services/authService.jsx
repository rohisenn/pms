import axios from 'axios';

// The base URL should ideally be in a configuration file
const API_URL = 'http://localhost:8080/api/auth';

/**
 * Sends a login request to the backend.
 * @param {string} email The user's email.
 * @param {string} password The user's password.
 * @returns {Promise<Object>} The response data from the server.
 */
export const login = async (email, password) => {
    // This function calls the login endpoint defined in the SRS 
    const response = await axios.post(`${API_URL}/login`, {
        email,
        password,
    });
    return response.data;
};

// You can add other auth-related functions here, like logout()
export const logout = () => {
    localStorage.removeItem('token');
};