import type { Movie } from "../types/Movie";
export const URL_BASE = "https://api.themoviedb.org/3/discover/movie"
export const IMG_URL = "https://image.tmdb.org/t/p/w500";
export const OPTIONS = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjNzNlYjQ3NDgzZjQwMWIwOTcwNGIwMWU1Njk1OTA3ZCIsIm5iZiI6MTc0NDY1NzE5Ni40NDUsInN1YiI6IjY3ZmQ1YjJjYWFjZjdjZmIyNjk5OTYxOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.-oIQeGkD7iUB5IxHbgulPV-iKwOR4IpAZvATN4zcIx4'
    }
};

export async function getTrendingMovies(page: number): Promise<Movie[]> {
    const response = await fetch(`${URL_BASE}?page=${page}`, OPTIONS);

    if(!response.ok){
        throw new Error(`Erro ao acessar a API: ${response.status}`);
    };

    const data = await response.json();
    return data.results as Movie[];
}

      