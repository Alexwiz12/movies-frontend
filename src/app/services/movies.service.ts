import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class MoviesService {

private apiUrl = 'https://api-movies-1-rnpo.onrender.com/api/movies';

  constructor(private http: HttpClient) { }

  // Mostrar todas las películas
  getMovies(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  // Mostrar una película por ID
  getMovie(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  // Agregar película
  addMovie(movie: any): Observable<any> {
    return this.http.post(this.apiUrl, movie);
  }

  // Actualizar película
  updateMovie(id: number, movie: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, movie);
  }

  // Eliminar película
  deleteMovie(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}