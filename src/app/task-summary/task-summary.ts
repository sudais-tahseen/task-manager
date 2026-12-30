import { Component, inject } from '@angular/core';
import { TaskStore } from '../task-store';

@Component({
  selector: 'app-task-summary',
  templateUrl: './task-summary.html',
})
export class TaskSummary {
  store = inject(TaskStore);
}