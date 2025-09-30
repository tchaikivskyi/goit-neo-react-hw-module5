import { Link, useLocation } from "react-router-dom";
import { IMAGE_BASE } from "@/api";
import type { MovieType } from "@/types";
import css from "./style.module.css";

export default function MovieList({ movies }: { movies: MovieType[] }) {
  const location = useLocation();
  if (!movies?.length) return null;

  return (
    <ul className={css.list}>
      {movies.map((movie) => (
        <li key={movie.id} className={css.item}>
          <Link
            to={`/movies/${movie.id}`}
            state={{ from: location }}
            className={css.link}
          >
            <img
              src={
                movie.poster_path
                  ? `${IMAGE_BASE}${movie.poster_path}`
                  : "/placeholder.png"
              }
              alt={movie.title}
              className={css.image}
            />
            <div className={css.content}>
              <p className={css.title}>{movie.title}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
