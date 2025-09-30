import { useEffect, useState, useRef, Suspense, lazy } from "react";
import {
  useParams,
  Link,
  useLocation,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { fetchMovieDetails, IMAGE_BASE } from "@/api";
import Loader from "@/components/Loader";
import NotFound from "@/components/NoFound";
import type { MovieType } from "@/types";
import css from "./styles.module.css";

const MovieCast = lazy(() => import("@/components/MovieCast"));
const MovieReviews = lazy(() => import("@/components/MovieReviews"));

export default function MovieDetailsPage() {
  const { movieId } = useParams();
  const location = useLocation();
  const backRef = useRef(location.state?.from ?? "/movies");

  const [movie, setMovie] = useState<MovieType | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!movieId) return;

    setLoading(true);
    fetchMovieDetails(movieId)
      .then(setMovie)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [movieId]);

  if (loading) return <Loader />;
  if (!movie) return <NotFound title="No movie found." />;

  return (
    <div className={css.container}>
      <div className={css.header}>
        <Link to={backRef.current} className={css.backButton}>
          &#8592;
        </Link>
        <h2 className={css.title}>{movie.title}</h2>
      </div>

      {movie.poster_path && (
        <img
          src={`${IMAGE_BASE}${movie.poster_path}`}
          alt={movie.title}
          className={css.poster}
        />
      )}
      <p className={css.overview}>{movie.overview}</p>

      <nav className={css.navigation}>
        <Link
          to={`/movies/${movieId}/cast`}
          state={{ from: backRef.current }}
          className={css.navLink}
        >
          Cast
        </Link>
        <Link
          to={`/movies/${movieId}/reviews`}
          state={{ from: backRef.current }}
          className={css.navLink}
        >
          Reviews
        </Link>
      </nav>

      <div className={css.content}>
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="cast" element={<MovieCast />} />
            <Route path="reviews" element={<MovieReviews />} />
            <Route index element={<Navigate to="cast" replace />} />
          </Routes>
        </Suspense>
      </div>
    </div>
  );
}
