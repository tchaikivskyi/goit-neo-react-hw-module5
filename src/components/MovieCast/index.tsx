import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchMovieCredits, IMAGE_BASE } from "@/api";
import type { CastType } from "@/types";
import css from "./style.module.css";

export default function MovieCast() {
  const { movieId } = useParams();
  const [cast, setCast] = useState<CastType[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!movieId) return;

    setLoading(true);
    fetchMovieCredits(movieId)
      .then((data) => setCast(data.cast || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [movieId]);

  if (loading) return <p className="loading-text">Loading cast...</p>;
  if (!cast.length)
    return <p className="no-info-text">No cast info available.</p>;

  return (
    <ul className={css.castList}>
      {cast.map((member) => (
        <li key={member.cast_id} className={css.castItem}>
          <img
            src={
              member.profile_path
                ? `${IMAGE_BASE}${member.profile_path}`
                : "/avatar.png"
            }
            alt={member.name}
            className={css.actorImage}
          />
          <div className={css.actorInfo}>
            <p className={css.actorName}>{member.name}</p>
            <p className={css.actorCharacter}>{member.character}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
