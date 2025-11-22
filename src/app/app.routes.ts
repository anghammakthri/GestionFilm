import { Routes } from '@angular/router';
import { ListeFilm } from './liste-film/liste-film';
import { AjoutFilm } from './ajout-film/ajout-film';
import { EditFilm } from './edit-film/edit-film';

export const routes: Routes = [{path:"lfilms",component:ListeFilm},{path:"add-Films",component:AjoutFilm},{path:"edit-film/:id",component:EditFilm}];
