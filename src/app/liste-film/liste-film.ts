import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Film } from '../Model/film';
import { FilmService } from '../service/film-service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-liste-film',
  imports: [CommonModule,RouterModule],
  templateUrl: './liste-film.html',

})
export class ListeFilm implements OnInit {
  tfilms!:Film[]
  constructor(private fs:FilmService){}
  getAllFilms(){this.fs.getFilms().subscribe(data=>this.tfilms=data)}
  ngOnInit(): void {
    this.getAllFilms()
  }
  deleteFilm(id:number){this.fs.deleteFilm(id).subscribe(data=>this.getAllFilms())}
  updateFilm(film:Film){this.fs.updateFilm(film).subscribe(data=>this.getAllFilms())}
}
