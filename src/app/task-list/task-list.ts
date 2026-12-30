import { Component, inject, signal } from '@angular/core';
import { TaskStore } from '../task-store';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.html',
})
export class TaskList {
  store = inject(TaskStore);

  editingId = signal<number | null>(null);

save(id: number, title: string) {
  this.store.update(id, title);
  this.editingId.set(null);
}
}