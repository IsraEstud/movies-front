const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export interface Movie {
  id: string;
  title: string;
  description?: string;
  poster?: string;
  releaseYear?: number;
  source: 'tmdb' | 'internal';
}

const getHeaders = () => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

export const moviesService = {
  async getAllMovies(page: number = 1): Promise<{ data: Movie[] }> {
    const response = await fetch(`${API_URL}/movies?page=${page}`, {
      headers: getHeaders(),
    });
    return response.json();
  },

  async searchMovies(query: string, page: number = 1): Promise<{ data: Movie[] }> {
    const response = await fetch(`${API_URL}/movies/search?q=${encodeURIComponent(query)}&page=${page}`, {
      headers: getHeaders(),
    });
    return response.json();
  },

  async getMovieById(id: string): Promise<{ data: Movie }> {
    const response = await fetch(`${API_URL}/movies/${id}`, {
      headers: getHeaders(),
    });
    return response.json();
  },

  async createMovie(movie: Partial<Movie>): Promise<{ data: Movie }> {
    const response = await fetch(`${API_URL}/movies`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(movie),
    });
    return response.json();
  },

  async updateMovie(id: string, movie: Partial<Movie>): Promise<{ data: Movie }> {
    const response = await fetch(`${API_URL}/movies/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(movie),
    });
    return response.json();
  },

  async deleteMovie(id: string): Promise<void> {
    await fetch(`${API_URL}/movies/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
  },
};
