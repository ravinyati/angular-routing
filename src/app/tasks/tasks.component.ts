import { Component, computed, inject, input } from '@angular/core';
import { TasksService } from '../tasks/tasks.service';
import { TaskComponent } from './task/task.component';
import { Task } from './task/task.model';

@Component({
  selector: 'app-tasks',
  standalone: true,
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
  imports: [TaskComponent],
})
export class TasksComponent {
  userId = input.required<string>();
  private taskService = inject(TasksService);
  userTasks = computed(() =>
    this.taskService.allTasks().filter((t) => t.userId === this.userId()),
  );
}
