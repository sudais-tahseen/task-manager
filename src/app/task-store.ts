import { Injectable, computed, effect, signal } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  done: boolean;
}

@Injectable({ providedIn: 'root' })
export class TaskStore {
  tasks = signal<Task[]>(
    JSON.parse(localStorage.getItem('tasks') ?? '[]')
  );

  total = computed(() => this.tasks().length);
  completed = computed(() => this.tasks().filter(t => t.done).length);
  pending = computed(() => this.total() - this.completed());

  constructor() {
    effect(() => {
      localStorage.setItem('tasks', JSON.stringify(this.tasks()));
    });
  }

  add(title: string) {
    if (!title.trim()) return;
    this.tasks.update(list => [
      ...list,
      { id: Date.now(), title: title.trim(), done: false },
    ]);
  }

  remove(id: number) {
    this.tasks.update(list => list.filter(t => t.id !== id));
  }

  toggle(id: number) {
    this.tasks.update(list =>
      list.map(t => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  update(id: number, title: string) {
    if (!title.trim()) return;
    this.tasks.update(list =>
      list.map(t => (t.id === id ? { ...t, title: title.trim() } : t))
    );
  }
}