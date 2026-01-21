import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MovieService, Movie } from '../movie.service';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-detail.component.html',
  styleUrls: ['./movie-detail.component.css']
})
export class MovieDetailComponent implements OnInit {
  movie: Movie | undefined;
  loading = true;
  movieId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.movieId = +id;
      this.loadMovie(this.movieId);
    }
  }

  loadMovie(id: number): void {
    this.movieService.getMovieById(id).subscribe(
      movie => {
        this.movie = movie;
        this.loading = false;
        if (!movie) {
          // Movie not found, redirect to list
          setTimeout(() => {
            this.router.navigate(['/']);
          }, 2000);
        }
      }
    );
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
