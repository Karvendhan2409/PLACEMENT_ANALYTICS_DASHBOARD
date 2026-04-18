// API Configuration
// Uses the Render backend URL for production or localhost for development

const getApiBaseUrl = () => {
  // Development: use localhost
  if (process.env.NODE_ENV === 'development' && window.location.hostname === 'localhost') {
    return 'http://localhost:5000';
  }
  
  // Production: use Render backend URL
  if (process.env.REACT_APP_API_URL) {
    return process.env.REACT_APP_API_URL;
  }
  
  // Fallback to relative path (for local development with proxy)
  return '';
};

export const API_BASE = getApiBaseUrl();

export const getApiUrl = (endpoint) => {
  // Remove leading slash if present
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  
  // Use absolute URL for production
  if (API_BASE) {
    return `${API_BASE}/api${cleanEndpoint}`;
  }
  
  // Use relative path for local development
  return `/api${cleanEndpoint}`;
};
