import { useEffect, useState } from "react";
import { fetchTrending } from "./../api";
import MovieList from "./../components/MovieList";
import Error from "./../components/Error";
import Loader from "../components/Loader";

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchTrending()
      .then(setMovies)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <h1 style={{ marginBottom: "30px" }}>Trending today</h1>
      {loading && <Loader />}
      {error && <Error error={error} />}
      <MovieList movies={movies} />
    </>
  );
}
