import { Inject, Injectable } from '@angular/core';
import { inject } from '@angular/core';
import { signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { take } from 'rxjs';
import { MovieDetails } from '../models/movieDetails.interface';
import { SearchResults } from '../models/movieDetails.interface';


@Injectable({
  providedIn: 'root',
})
export class MovieApi {
  public movie = signal<MovieDetails | null>(null);

  public movies = signal<SearchResults>({
    Search: [],
    Response: '',
    Error: undefined,
    totalResults: '',
    SearchTerm: ''
  });

  private _api = "https://www.omdbapi.com/?apikey=";
  private _apikey = "dc01b790";

  protected _http = inject(HttpClient);

  public getMovie(imdbID:string){
    const url = `${this._api+this._apikey}&i=${imdbID}`;

    this._http.get<MovieDetails>(url)
      .pipe(take(1))
        .subscribe(data => {
          this.movie.set(data);
          console.log(this.movie());
        })
  }

  public getMovies(title:string, page:number){
    const url = `${this._api+this._apikey}&s=${title}&page=${page}`;

    this._http.get<SearchResults>(url)
      .pipe(take(1))
        .subscribe(data => {
          this.movies.set(data);
          this.movies().SearchTerm = title;
          console.log(this.movies());
        })
  }
}
