import { Link } from "react-router-dom";
import css from "./style.module.css";

export default function NotFound({
  title = "404 — Not Found",
}: {
  title?: string;
}) {
  return (
    <div className={css.content}>
      <h2 className={css.text}>{title}</h2>
      <Link to="/" className={css.button}>
        Go to Home
      </Link>
    </div>
  );
}
