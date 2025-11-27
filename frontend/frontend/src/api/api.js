// API client using Fetch instead of Axios
const baseURL = 'http://localhost:5001/api';

const api = {
  get: async (url) => {
    const res = await fetch(baseURL + url);
    if (!res.ok) throw new Error(`Error: ${res.status}`);
    return { data: await res.json() };
  },
  post: async (url, data) => {
    const res = await fetch(baseURL + url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`Error: ${res.status}`);
    return { data: await res.json() };
  },
  put: async (url, data) => {
    const res = await fetch(baseURL + url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`Error: ${res.status}`);
    return { data: await res.json() };
  },
  delete: async (url) => {
    const res = await fetch(baseURL + url, { method: 'DELETE' });
    if (!res.ok) throw new Error(`Error: ${res.status}`);
    return { data: await res.json() };
  }
};

export default api;
