import { Component, computed, signal } from '@angular/core';
import { inject } from '@angular/core';
import { MovieApi } from '../../services/movie-api';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-results',
  imports: [RouterLink],
  templateUrl: './results.html',
  styleUrl: './results.css',
})
export class Results {
  public movieApi = inject(MovieApi);

  currentPage = signal<number>(1);

  totalPages = computed(() => {
    return this.movieApi.movies().totalResults ? Math.ceil(Number(this.movieApi.movies().totalResults) / 10) : 1;
  });

  goToNextPage() {
    this.currentPage.set(this.currentPage() + 1);
    this.movieApi.getMovies(this.movieApi.movies().SearchTerm, this.currentPage());
  }

  goToPreviousPage() {
    this.currentPage.set(this.currentPage() - 1);
    this.movieApi.getMovies(this.movieApi.movies().SearchTerm, this.currentPage());
  }



}
