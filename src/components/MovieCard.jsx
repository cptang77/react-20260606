import StarIcon from "../../assets/star.svg";
import NoMoviePng from "../../assets/no-movie.png";

export default function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img
        src={
          movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : NoMoviePng
        }
        alt={movie.title}
        className="movie-poster"
      />
      <div className="mt-4 movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <div className="content">
          <div className="rating">
            <img src={StarIcon} alt="star icon" className="star-icon" />
            <span>
              {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
            </span>
            <span>-</span>
            <p className="lang">{movie.original_language}</p>
            <span>-</span>
            <p className="year">
              {movie.release_date ? movie.release_date.split("-")[0] : "N/A"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
