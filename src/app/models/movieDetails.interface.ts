export interface MovieDetails {
    imdbID:string;
    Title:string;
    Year:string;
    Released:string;
    Runtime:string;
    Type:string;
    Genre:string;
    imdbRating:string;
    imdbVotes:string;
    Director:string;
    Writer:string;
    Poster:string;
    Response:string;
    Error:string;
    Plot:string;
    Actors:string;
}

export interface SearchResults{
    Search: MovieDetails[];
    totalResults?: string;
    Response: string;
    Error?: string;
    SearchTerm: string;
}