// URL du backend. En dev sans backend, laissez vide -> fallback mocks (données liées garanties).
// Pour connecter le vrai backend Express : créez un fichier .env avec VITE_API_URL=http://localhost:4000
export const API_BASE_URL: string =
  (import.meta as unknown as { env: Record<string, string> }).env?.VITE_API_URL ?? '';

export const API_TIMEOUT_MS = 8000;

// Délai simulé quand on utilise les mocks (pour voir le Splash correctement)
export const MOCK_LATENCY_MS = 600;

export const isApiConfigured = () => API_BASE_URL.trim().length > 0;
