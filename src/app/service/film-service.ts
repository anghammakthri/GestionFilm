import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Film } from '../Model/film';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FilmService {
  api:string='http://localhost:3000/Films';
  constructor(private http: HttpClient) {}
  getFilms() : Observable<Film[]> {
    return this.http.get<Film[]>(this.api);
  }
  deleteFilm(id:number){
    return this.http.delete(`${this.api}/${id}`);
  }
  updateFilm(film: Film): Observable<any> {
  return this.http.put(`${this.api}/${film.id}`, film);
}

  //creation
  postFilm(film:Film){
    return this.http.post(this.api,film);
  }
  getFilmById(id: number) {
  return this.http.get<Film>(`http://localhost:3000/Films/${id}`);
}

  
}
