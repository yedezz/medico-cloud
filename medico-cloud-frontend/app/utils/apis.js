// utils/api.js
import axios from 'axios';

// Définir l'URL de base de l'API (peut être dynamique selon l'environnement)
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001', // Utilise l'URL de ton backend NestJS
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
