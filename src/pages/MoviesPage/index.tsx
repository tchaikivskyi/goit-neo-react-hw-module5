import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { searchMovies } from "@/api";
import MovieList from "@/components/MovieList";
import Loader from "@/components/Loader";
import css from "./styles.module.css";

export default function MoviesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query") ?? "";
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query) {
      setMovies([]);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    searchMovies(query)
      .then((data) => {
        setMovies(data.results || []);
        if (data.results.length === 0) {
          setError(`No movies found for "${query}"`);
        }
      })
      .catch((err) => {
        console.error("Search error:", err);
        setError("Failed to search movies. Please try again.");
        setMovies([]);
      })
      .finally(() => setLoading(false));
  }, [query]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const searchQuery = (
      form.elements.namedItem("query") as HTMLInputElement
    ).value.trim();

    if (searchQuery) {
      setSearchParams({ query: searchQuery });
    } else {
      setSearchParams({});
      setMovies([]);
      setError(null);
    }
  };

  const handleInputChange = () => {
    if (error) {
      setError(null);
    }
  };

  return (
    <div className={css.container}>
      <h1 className={css.title}>Search Movies</h1>

      <form onSubmit={handleSubmit} className={css.searchForm}>
        <input
          name="query"
          defaultValue={query}
          placeholder="Enter movie title..."
          className={css.searchInput}
          onChange={handleInputChange}
        />
        <button type="submit" className={css.searchButton} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <div className={css.errorMessage}>{error}</div>}

      {query && !loading && !error && (
        <div className={css.resultsInfo}>
          Found {movies.length} results for:{" "}
          <span className={css.queryText}>"{query}"</span>
        </div>
      )}

      {loading && (
        <div className={css.loaderContainer}>
          <Loader />
        </div>
      )}

      {!loading && query && movies.length > 0 && <MovieList movies={movies} />}

      {!loading && !query && (
        <div className={css.noResults}>
          <div className={css.searchIcon}>🔍</div>
          <h3 className={css.noResultsTitle}>Start Searching</h3>
          <p className={css.noResultsText}>
            Enter a movie title in the search box above to find movies.
          </p>
        </div>
      )}
    </div>
  );
}
