// src/app/task.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  // URL of your backend API (Flask)
  private apiUrl = 'http://127.0.0.1:5000/tasks';

  constructor(private http: HttpClient) { }

  // Get all tasks
  getTasks(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  // Add a new task
  addTask(task: any): Observable<any> {
    return this.http.post(this.apiUrl, task);
  }

  // Update a task (e.g., mark as completed)
  updateTask(id: number, task: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, task);
  }

  // Delete a task
  deleteTask(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}  