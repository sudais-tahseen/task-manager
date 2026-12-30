import { Component } from '@angular/core';
import { TaskForm } from './task-form/task-form';
import { TaskList } from './task-list/task-list';
import { TaskSummary } from './task-summary/task-summary';

@Component({
  selector: 'app-root',
  imports: [TaskSummary, TaskForm, TaskList],
  templateUrl: './app.html',
})
export class App {}