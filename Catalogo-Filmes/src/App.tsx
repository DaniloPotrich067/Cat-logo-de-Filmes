import { useEffect, useState } from 'react'

import './App.css'

import type { Movie } from './types/Movie'

import { getTrendingMovies } from './services/Tmdb'

import MovieCard from './components/MovieCard'
import SearchBar from './components/SearchBar'
import Pagination from './components/Pagination'
import SideBar from './components/SideBar'
import MovieModal from './components/MovieModal'

function App() {

  // ───────────────── STATES ─────────────────

  const [movies, setMovies] = useState<Movie[]>([])

  const [loading, setLoading] =
    useState<boolean>(false)

  const [error, setError] =
    useState("")

  const [term, setTerm] =
    useState("")

  const [page, setPage] =
    useState<number>(1)

  const [genre, setGenre] =
    useState<number | null>(null)

  const [selectedMovie, setSelectedMovie] =
    useState<Movie | null>(null)

  // ───────────────── FILTRO ─────────────────

  const BuscaFilmes = movies.filter((movie) => {

    const matchTitle =
      movie.title
        .toLowerCase()
        .includes(term.toLowerCase())

    const matchGenre =
      genre === null ||
      movie.genre_ids.includes(genre)

    return matchTitle && matchGenre
  })

  // ───────────────── FETCH ─────────────────

  useEffect(() => {

    async function fetchMovies() {

      try {

        setLoading(true)

        const movies =
          await getTrendingMovies(page)

        setMovies(movies)

      } catch (error) {

        setError(
          "Erro ao buscar filmes."
        )

      } finally {

        setLoading(false)
      }
    }

    fetchMovies()

  }, [page])

  // ───────────────── RENDER ─────────────────

  if (loading) {
    return (
      <p className='Loading'>
        Carregando...
      </p>
    )
  }

  if (error) {
    return (
      <p className='Error'>
        {error}
      </p>
    )
  }

  return (
    <div className="Container">

      <SideBar
        setGenre={setGenre}
      />

      <main className="MainContent">
        <h3>Bem vindo(a) ao <span>DevMovies</span>!</h3>
        <p>Aproveite nosso catálogo de filmes e divirta-se com nossa variedade !</p>
        <SearchBar
          term={term}
          setTerm={setTerm}
        />

        <Pagination
          page={page}
          setPage={setPage}
        />

        <div className="MovieGrid">

          {BuscaFilmes.map((movie) => (

            <MovieCard
              key={movie.id}
              movie={movie}
              setSelectedMovie={setSelectedMovie}
            />

          ))}

        </div>

        <Pagination
          page={page}
          setPage={setPage}
        />

      </main>
      {
        selectedMovie && (
          <MovieModal
            movie={selectedMovie}
            setSelectedMovie={setSelectedMovie}
          />
        )
      }

    </div>
  )
}

export default App