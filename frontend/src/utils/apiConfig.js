// API Configuration
// Uses relative /api paths that work both locally (with proxy) and on Vercel

export const getApiUrl = (endpoint) => {
  // Remove leading slash if present
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `/api${cleanEndpoint}`;
};

export const API_BASE = '/api';
