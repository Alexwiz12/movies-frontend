import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MoviesService } from '../services/movies.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './movies.component.html'
})

export class MoviesComponent implements OnInit {

  movies: any[] = [];

  constructor(private moviesService: MoviesService) {}

  ngOnInit(): void {

    this.moviesService.getMovies().subscribe((data: any[]) => {

      this.movies = data;

      console.log(data);

    });

  }

  deleteMovie(id: number) {

    if(confirm('¿Deseas eliminar esta película?')) {

      console.log(id);

    }

  }

}