import { Component } from '@angular/core';
import { ApiService } from './api.service';

@Component({
  selector: 'app-root',
  template: `
    <button (click)="fetchPosts()">Get Posts</button>
    <button (click)="fetchUsers()">Get Users</button>
    <button (click)="fetchTodos()">Get Todos</button>
  `,
  standalone: true,
  imports: []
})
export class AppComponent {
  constructor(private apiService: ApiService) {}

  fetchPosts() {
    this.apiService.getPosts().subscribe(console.log);
  }

  fetchUsers() {
    this.apiService.getUsers().subscribe(console.log);
  }

  fetchTodos() {
    this.apiService.getTodos().subscribe(console.log);
  }
}
