import { NavLink } from "react-router-dom";
import css from "./style.module.css";

export default function Navigation() {
  return (
    <header className={css.header}>
      <nav
        className={[css.nav, "container"].join(" ")}
        aria-label="Main navigation"
      >
        <NavLink
          to="/"
          className={({ isActive }) =>
            [css.link, isActive ? css.active : ""].join(" ")
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/movies"
          className={({ isActive }) =>
            [css.link, isActive ? css.active : ""].join(" ")
          }
        >
          Movies
        </NavLink>
      </nav>
    </header>
  );
}
