import { Component, OnInit } from '@angular/core';
import { MovieService, Movie } from '../movie.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-movie-list',
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.css']
})
export class MovieListComponent implements OnInit {
  movies: Movie[] = [];
  loading = true;

  constructor(
    private movieService: MovieService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.movieService.getMovies().subscribe(
      movies => {
        this.movies = movies;
        this.loading = false;
      }
    );
  }

  onMovieClick(movieId: number): void {
    this.router.navigate(['/movie', movieId]);
  }
}
