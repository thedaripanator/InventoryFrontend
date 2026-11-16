import axios from 'axios';

const API = axios.create({
  baseURL: 'https://inventorybackend-09du.onrender.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default API;
