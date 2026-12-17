import './training';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Color } from '../enums/Color';
import { Collection } from '../collection';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  companyName = 'РУМТИБЕТ';

  lastVisit = '';
  visitCount = 0;

  destinations = new Collection<string>(['Египет', 'Турция']);
  prices = new Collection<number>([500, 700, 900]);


constructor() {
  this.saveLastVisit();
  this.saveVisitCount();
}

saveLastVisit(): void {
  this.lastVisit = localStorage.getItem('lastVisit') || 'Первое посещение';
  localStorage.setItem('lastVisit', new Date().toLocaleString());
}

saveVisitCount(): void {
  this.visitCount = Number(localStorage.getItem('visitCount') || 0) + 1;
  localStorage.setItem('visitCount', String(this.visitCount));
}

isPrimaryColor(color: Color): boolean {
  return [Color.Red, Color.Green, Color.Blue].includes(color);
}
}
