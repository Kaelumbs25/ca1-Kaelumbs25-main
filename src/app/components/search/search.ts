import { Component } from '@angular/core';
import { MovieApi } from '../../services/movie-api';
import { FormsModule } from '@angular/forms';
import { inject } from '@angular/core';
@Component({
  selector: 'app-search',
  imports: [FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  movieApi = inject(MovieApi);

  protected title: string = '';
  

  protected search() {
    this.movieApi.getMovies(this.title, 1);
    this.title = '';
  }
}
