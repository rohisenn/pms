// API utility for HTTP requests
const API_BASE = '/api';

export const get = async (url) => {
  const res = await fetch(`${API_BASE}${url}`);
  return res.json();
};

export const post = async (url, data) => {
  const res = await fetch(`${API_BASE}${url}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const put = async (url, data) => {
  const res = await fetch(`${API_BASE}${url}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const del = async (url) => {
  const res = await fetch(`${API_BASE}${url}`, { method: 'DELETE' });
  return res.json();
};
