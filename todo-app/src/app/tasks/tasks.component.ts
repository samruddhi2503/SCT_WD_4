import { Component, OnInit } from '@angular/core';
import { TaskService } from '../task.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css']
})
export class TasksComponent implements OnInit {
  tasks: any[] = [];
  
  // ✅ Declare these properties for ngModel binding
  newTaskName: string = '';
  newTaskDue: string = '';
  newListName: string = '';

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe(data => this.tasks = data);
  }

  addTask() {
    if (!this.newTaskName.trim()) return;

    const task = {
      List: this.newListName || 'Default',
      Task: this.newTaskName,
      DueDate: this.newTaskDue,
      Completed: false
    };

    this.taskService.addTask(task).subscribe(() => {
      this.newTaskName = '';
      this.newTaskDue = '';
      this.newListName = '';
      this.loadTasks();
    });
  }

  completeTask(task: any) {
    this.taskService.updateTask(task.ID, { Completed: true }).subscribe(() => this.loadTasks());
  }

  deleteTask(task: any) {
    this.taskService.deleteTask(task.ID).subscribe(() => this.loadTasks());
  }
}
