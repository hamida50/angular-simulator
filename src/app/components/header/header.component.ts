import { Component, OnInit, OnDestroy } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [DatePipe, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit, OnDestroy {
  public readonly companyName: string = 'РУМТИБЕТ';
  public readonly navigation = [
    { title: 'Главная', path: '/' },
    { title: 'Пользователи', path: '/users' },
  ];
  public currentDate: Date = new Date();
  public clickCount: number = 0;
  public showClock: boolean = true;
  private intervalId?: ReturnType<typeof setInterval>;

  public ngOnInit(): void {
    this.intervalId = setInterval(() => (this.currentDate = new Date()), 1000);
  }

  public ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }

  public increaseCount(): void {
    this.clickCount++;
  }

  public decreaseCount(): void {
    if (this.clickCount > 0) this.clickCount--;
  }

  public toggleDisplay(): void {
    this.showClock = !this.showClock;
  }
}
