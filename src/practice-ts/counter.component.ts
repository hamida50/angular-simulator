import { Component } from '@angular/core';

@Component({
  selector: 'app-practice-counter',
  standalone: true,
  template: `
    <h2>Счётчик: {{ count }}</h2>
    <button type="button" (click)="increase()">Увеличить</button>
    <button type="button" (click)="decrease()" [disabled]="count === 0">Уменьшить</button>
    <button type="button" (click)="reset()">Сбросить</button>
  `,
})
export class PracticeCounterComponent {
  public count: number = 0;

  public increase(): void {
    this.count++;
  }

  public decrease(): void {
    if (this.count > 0) {
      this.count--;
    }
  }

  public reset(): void {
    this.count = 0;
  }
}
