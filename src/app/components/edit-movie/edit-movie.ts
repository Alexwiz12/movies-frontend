import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-edit-movie',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './edit-movie.html',
  styleUrl: './edit-movie.css',
})
export class EditMovie implements OnInit {

  id!: number;

  movie = {
    title: '',
    synopsis: '',
    year: ''
  };

  constructor(
    private route: ActivatedRoute,
    private moviesService: MoviesService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.moviesService.getMovie(this.id).subscribe((data) => {

      this.movie = data;

    });

  }

  updateMovie() {

    this.moviesService.updateMovie(this.id, this.movie).subscribe(() => {

      alert('Película actualizada');

      this.router.navigate(['/movies']);

    });

  }

}