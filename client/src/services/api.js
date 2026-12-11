const API_URL = 'http://localhost:5000/api';

/**
 * Helper centralisé pour appeler l'API REST avec gestion des cookies HttpOnly.
 */
export async function apiFetch(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    credentials: 'include', // Envoie automatiquement le cookie JWT HttpOnly
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Une erreur est survenue');
  }

  return data;
}
