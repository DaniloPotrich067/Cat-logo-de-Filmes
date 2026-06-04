import type { Movie } from '../types/Movie'
import { IMG_URL } from '../services/Tmdb';

interface Props {
  movie: Movie;
  setSelectedMovie: React.Dispatch<React.SetStateAction<Movie|null>>
}

function MovieCard({ movie,setSelectedMovie }: Props) {
  return (
    <div className='Card' onClick={() => setSelectedMovie(movie)}>
      <img src={IMG_URL + movie.poster_path} alt={movie.title} />
      <div className='CardContent'>
        <h3 className='CardTitle'>{movie.title}</h3>
        <p className='CardOverview'>{movie.overview}</p>
        <div className='CardFooter'>
          <span className='CardRating'>⭐Avaliação: {movie.vote_average.toFixed(1)}</span>
          <br />
          <span className='CardDate'>Data de lançamento: {movie.release_date}</span>
        </div>
      </div>
    </div>
  )
}

export default MovieCard