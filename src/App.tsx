import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import Navigation from "@components/Navigation";
import Loader from "@components/Loader";

const HomePage = lazy(() => import("@pages/HomePage"));
const MoviesPage = lazy(() => import("@pages/MoviesPage"));
const MovieDetailsPage = lazy(() => import("@pages/MovieDetailsPage"));
const NotFoundPage = lazy(() => import("@components/NoFound"));

export default function App() {
  return (
    <>
      <Navigation />
      <main>
        <div className="container">
          <Suspense fallback={<Loader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/movies" element={<MoviesPage />} />
              <Route path="/movies/:movieId/*" element={<MovieDetailsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </div>
      </main>
    </>
  );
}
