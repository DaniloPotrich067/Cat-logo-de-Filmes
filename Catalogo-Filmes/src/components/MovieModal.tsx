import type { Movie } from "../types/Movie"
import { IMG_URL } from "../services/Tmdb"

interface Props{
  movie: Movie
  setSelectedMovie:
    React.Dispatch<
      React.SetStateAction<Movie | null>
    >
}

function MovieModal({
  movie,
  setSelectedMovie
}: Props){

  return(

    <div
      className="ModalOverlay"
      onClick={() => setSelectedMovie(null)}
    >

      <div
        className="Modal"
        onClick={(e) => e.stopPropagation()}
      >

        <img
          src={IMG_URL + movie.poster_path}
          alt={movie.title}
        />

        <div className="ModalContent">

          <h2 className="ModalTitle">
            {movie.title}
          </h2>

          <p className="ModalOverview">
            {movie.overview}
          </p>

          <div className="ModalFooter">

            <div>
              <p className="CardRating">
                ⭐ {movie.vote_average.toFixed(1)}
              </p>

              <p className="CardDate">
                {movie.release_date}
              </p>
            </div>

            <button
              onClick={() => setSelectedMovie(null)}
            >
              Fechar
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}

export default MovieModal