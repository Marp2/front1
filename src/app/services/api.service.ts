import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { Post } from '../models/post.interface';

import { User } from '../models/user.interface';

@Injectable({
  providedIn: 'root'
})

export class ApiService {

  private baseUrl = 'https://jsonplaceholder.typicode.com';

  constructor(private http: HttpClient) {}

  // ===== POSTS =====
  obtenerPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.baseUrl}/posts`);
  }

  // ===== USUARIOS =====
  obtenerUsuarios(): Observable<User[]> {
    return this.http.get<User[]>(`${this.baseUrl}/users`);
  }

}