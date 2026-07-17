import { Component, Input } from '@angular/core';
import { TaskComponent } from './task/task';
import { NewTaskComponent } from './new-task/new-task';
import { NewTaskData } from './task/task.model';
import { TasksService } from './tasks.service';
@Component({
  selector: 'app-tasks',
  standalone: false,
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class TasksComponent {
  @Input({ required: true }) userId!: string;
  @Input({ required: true }) name!: string;
  isAddingTask = false;

  constructor(private taskService: TasksService) {
    this.taskService = taskService;
  }
  get selectedUserTasks() {
    return this.taskService.getUserTasks(this.userId);
  }
  onCompleteTask(id: string) {}
  onStartAddTask() {
    this.isAddingTask = true;
  }
  oncloseAddTask() {
    this.isAddingTask = false;
  }
}
