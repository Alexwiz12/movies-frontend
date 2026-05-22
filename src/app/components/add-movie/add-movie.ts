import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-add-movie',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-movie.html',
  styleUrl: './add-movie.css',
})
export class AddMovie {

  movie = {
    title: '',
    synopsis: '',
    year: ''
  };

  constructor(
    private moviesService: MoviesService,
    private router: Router
  ) {}

saveMovie() {

  this.moviesService.addMovie(this.movie).subscribe({

    next: (response) => {

      console.log(response);

      alert('Película agregada correctamente');

      this.router.navigate(['/movies']);

    },

    error: (error) => {

      console.error(error);

      alert('Error al guardar película');

    }

  });

}
  }

