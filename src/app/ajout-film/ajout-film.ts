import { Component } from '@angular/core';
import { Film } from '../Model/film';
import { FormsModule } from '@angular/forms';
import { FilmService } from '../service/film-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ajout-film',
  imports: [FormsModule],
  templateUrl: './ajout-film.html',
})
export class AjoutFilm {
  nouveauFilm :Film=new Film();
  constructor(private fs:FilmService, private router: Router){}
addFilm() {
  this.fs.postFilm(this.nouveauFilm).subscribe(() => {
    this.router.navigate(['lfilms']);
  });
}



}
