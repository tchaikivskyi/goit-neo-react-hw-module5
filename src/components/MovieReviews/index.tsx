import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchMovieReviews } from "@/api";
import type { ReviewType } from "@/types";
import css from "./style.module.css";

export default function MovieReviews() {
  const { movieId } = useParams();
  const [reviews, setReviews] = useState<ReviewType[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!movieId) return;

    setLoading(true);
    fetchMovieReviews(movieId)
      .then((data) => setReviews(data.results || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [movieId]);

  if (loading) return <p className="loading-text">Loading reviews...</p>;
  if (!reviews.length) return <p className="no-info-text">No reviews yet.</p>;

  return (
    <ul className={css.reviewsList}>
      {reviews.map((review) => (
        <li key={review.id} className={css.reviewItem}>
          <h4 className={css.reviewAuthor}>{review.author}</h4>
          <p className={css.reviewContent}>{review.content}</p>
        </li>
      ))}
    </ul>
  );
}
