import Movie from "./Movie";
import type { Movie as MovieType } from "../types/movies";

interface MovieListProps {
  movies: MovieType[];
  onSelectMovie: (id: string) => void;
}

export default function MovieList({ movies, onSelectMovie }: MovieListProps) {
  if (movies.length === 0) {
    return (
      <div className="flex min-h-80 items-center justify-center px-5 text-center">
        <p className="text-sm text-slate-400">
          Tokens to get the movies are over. Please come back to this site in 24
          hours.
        </p>
      </div>
    );
  }

  return (
    <ul
      className="max-h-[calc(100vh-250px)] overflow-y-auto p-3 sm:p-4"
      aria-label="Movie search results"
    >
      {movies.map((movie) => (
        <Movie key={movie.imdbID} movie={movie} onSelectMovie={onSelectMovie} />
      ))}
    </ul>
  );
}
