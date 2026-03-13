import { Component, input } from '@angular/core';
import { inject } from '@angular/core';
import { MovieApi } from '../../services/movie-api';
@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
  public movieApi = inject(MovieApi);

  protected id = input.required<string>(); 
  
  ngOnInit(){
    let movieID = this.id();
    this.movieApi.getMovie(movieID);
  }


}
