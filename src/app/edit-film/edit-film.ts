import { Component, OnInit } from '@angular/core';
import { FilmService } from '../service/film-service';
import { Film } from '../Model/film';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit-film',
  templateUrl: './edit-film.html',

  imports: [CommonModule, FormsModule,RouterModule],
})
export class EditFilm implements OnInit{
  id!: number;
  film!: Film;

  constructor(
    private fs: FilmService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = +this.route.snapshot.params['id'];
    this.fs.getFilmById(this.id).subscribe(f => {
      this.film = f;
    });
  }

  updateFilm() {
    this.fs.updateFilm(this.film).subscribe(() => {
      this.router.navigate(['lfilms']);
    });
  }
}
