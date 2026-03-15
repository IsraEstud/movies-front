const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export interface FavoriteMovie {
  id: string;
  title: string;
  description?: string;
  poster?: string;
  releaseYear?: number;
  source: 'tmdb' | 'internal';
  favoriteId: string;
}

const getHeaders = () => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

export const favoritesService = {
  async getFavorites(): Promise<{ data: FavoriteMovie[] }> {
    const response = await fetch(`${API_URL}/favorites`, {
      headers: getHeaders(),
    });
    return response.json();
  },

  async addFavorite(movieId: string): Promise<{ data: FavoriteMovie }> {
    const response = await fetch(`${API_URL}/favorites`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ movieId }),
    });
    return response.json();
  },

  async removeFavorite(favoriteId: string): Promise<void> {
    await fetch(`${API_URL}/favorites/${favoriteId}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
  },
};
