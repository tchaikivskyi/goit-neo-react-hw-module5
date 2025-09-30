import axios from "axios";

const BASE_URL = "https://api.themoviedb.org/3";
export const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const token = import.meta.env.VITE_THEMOVIEBD_ACCESS;

const client = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
});

export const fetchTrending = async () => {
  const resp = await client.get("/trending/movie/day");
  return resp.data.results;
};

export const searchMovies = async (query: string, page = 1) => {
  const resp = await client.get("/search/movie", {
    params: {
      query,
      include_adult: false,
      language: "en-US",
      page,
    },
  });
  return resp.data;
};

export const fetchMovieDetails = async (movieId: string) => {
  const resp = await client.get(`/movie/${movieId}`);
  return resp.data;
};

export const fetchMovieCredits = async (movieId: string) => {
  const resp = await client.get(`/movie/${movieId}/credits`);
  return resp.data;
};

export const fetchMovieReviews = async (movieId: string) => {
  const resp = await client.get(`/movie/${movieId}/reviews`);
  return resp.data;
};

export default client;
