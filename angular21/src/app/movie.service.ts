import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Movie {
  id: number;
  title: string;
  year: number;
  genre: string[];
  director: string;
  actors: string[];
  plot: string;
  rating: number;
  poster: string;
  duration: string;
}

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private movies: Movie[] = [
    {
      id: 1,
      title: 'The Dark Knight',
      year: 2008,
      genre: ['Action', 'Crime', 'Drama'],
      director: 'Christopher Nolan',
      actors: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'],
      plot: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
      rating: 9.0,
      poster: 'https://via.placeholder.com/300x450/1a1a1a/ffffff?text=The+Dark+Knight',
      duration: '152 min'
    },
    {
      id: 2,
      title: 'Inception',
      year: 2010,
      genre: ['Action', 'Sci-Fi', 'Thriller'],
      director: 'Christopher Nolan',
      actors: ['Leonardo DiCaprio', 'Marion Cotillard', 'Tom Hardy'],
      plot: 'A skilled thief is given a chance at redemption if he can successfully pull off an impossible heist: Inception, the planting of an idea into a target\'s subconscious.',
      rating: 8.8,
      poster: 'https://via.placeholder.com/300x450/2c3e50/ffffff?text=Inception',
      duration: '148 min'
    },
    {
      id: 3,
      title: 'Pulp Fiction',
      year: 1994,
      genre: ['Crime', 'Drama'],
      director: 'Quentin Tarantino',
      actors: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson'],
      plot: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
      rating: 8.9,
      poster: 'https://via.placeholder.com/300x450/e74c3c/ffffff?text=Pulp+Fiction',
      duration: '154 min'
    },
    {
      id: 4,
      title: 'The Matrix',
      year: 1999,
      genre: ['Action', 'Sci-Fi'],
      director: 'Lana Wachowski, Lilly Wachowski',
      actors: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss'],
      plot: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
      rating: 8.7,
      poster: 'https://via.placeholder.com/300x450/27ae60/ffffff?text=The+Matrix',
      duration: '136 min'
    },
    {
      id: 5,
      title: 'Interstellar',
      year: 2014,
      genre: ['Adventure', 'Drama', 'Sci-Fi'],
      director: 'Christopher Nolan',
      actors: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
      plot: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
      rating: 8.6,
      poster: 'https://via.placeholder.com/300x450/34495e/ffffff?text=Interstellar',
      duration: '169 min'
    },
    {
      id: 6,
      title: 'The Shawshank Redemption',
      year: 1994,
      genre: ['Drama'],
      director: 'Frank Darabont',
      actors: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton'],
      plot: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
      rating: 9.3,
      poster: 'https://via.placeholder.com/300x450/3498db/ffffff?text=Shawshank',
      duration: '142 min'
    },
    {
      id: 7,
      title: 'Fight Club',
      year: 1999,
      genre: ['Drama'],
      director: 'David Fincher',
      actors: ['Brad Pitt', 'Edward Norton', 'Helena Bonham Carter'],
      plot: 'An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into something much, much more.',
      rating: 8.8,
      poster: 'https://via.placeholder.com/300x450/e67e22/ffffff?text=Fight+Club',
      duration: '139 min'
    },
    {
      id: 8,
      title: 'Forrest Gump',
      year: 1994,
      genre: ['Drama', 'Romance'],
      director: 'Robert Zemeckis',
      actors: ['Tom Hanks', 'Robin Wright', 'Gary Sinise'],
      plot: 'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75.',
      rating: 8.8,
      poster: 'https://via.placeholder.com/300x450/16a085/ffffff?text=Forrest+Gump',
      duration: '142 min'
    }
  ];

  getMovies(): Observable<Movie[]> {
    return of(this.movies);
  }

  getMovieById(id: number): Observable<Movie | undefined> {
    const movie = this.movies.find(m => m.id === id);
    return of(movie);
  }
}
