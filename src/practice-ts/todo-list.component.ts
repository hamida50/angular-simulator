import { Component } from '@angular/core';

interface Task {
  id: number;
  title: string;
  done: boolean;
}

type Filter = 'all' | 'done' | 'active';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  template: `
    <h2>Список задач</h2>
    <input #input type="text" placeholder="Новая задача" />
    <button type="button" (click)="addTask(input.value); input.value = ''">Добавить</button>

    <p>Выполнено: {{ countDone() }}, не выполнено: {{ tasks.length - countDone() }}</p>

    <button type="button" (click)="setFilter('all')">Все</button>
    <button type="button" (click)="setFilter('done')">Выполненные</button>
    <button type="button" (click)="setFilter('active')">Невыполненные</button>

    @for (task of getVisibleTasks(); track task.id) {
      <p>
        <input type="checkbox" [checked]="task.done" (change)="toggleTask(task.id)" />
        {{ task.title }}
        <button type="button" (click)="removeTask(task.id)">Удалить</button>
      </p>
    }
  `,
})
export class TodoListComponent {
  private readonly key: string = 'practice-tasks';
  public tasks: Task[] = this.load();
  public filter: Filter = 'all';

  public addTask(value: string): void {
    const title: string = value.trim();
    if (!title) {
      return;
    }
    this.tasks = [...this.tasks, { id: Date.now(), title, done: false }];
    this.save();
  }

  public removeTask(id: number): void {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.save();
  }

  public toggleTask(id: number): void {
    this.tasks = this.tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task));
    this.save();
  }

  public setFilter(filter: Filter): void {
    this.filter = filter;
  }

  public getVisibleTasks(): Task[] {
    if (this.filter === 'all') {
      return this.tasks;
    }
    return this.tasks.filter((task) => task.done === (this.filter === 'done'));
  }

  public countDone(): number {
    return this.tasks.filter((task) => task.done).length;
  }

  private save(): void {
    localStorage.setItem(this.key, JSON.stringify(this.tasks));
  }

  private load(): Task[] {
    const data: string | null = localStorage.getItem(this.key);
    return data ? (JSON.parse(data) as Task[]) : [];
  }
}
