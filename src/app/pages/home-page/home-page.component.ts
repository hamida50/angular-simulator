import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToastService } from '../../services/toast.service';
import { LocalStorageService } from '../../services/local-storage.service';

@Component({
  selector: 'app-home-page',
  imports: [FormsModule],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {
  public readonly toast: ToastService = inject(ToastService);
  private readonly storage: LocalStorageService = inject(LocalStorageService);

  public tourLocation: string = '';
  public tourDate: string = '';
  public tourParticipants: string = '';
  public lastVisit: string = '';
  public visitCount: number = 0;

  public readonly advantages = [
    { title: 'Опытный гид', description: 'Профессиональный гид поможет организовать интересное путешествие.' },
    { title: 'Безопасный поход', description: 'Продуманный маршрут и внимание к безопасности.' },
    { title: 'Дополнительные цены', description: 'Дополнительные возможности для комфортного путешествия.' },
  ];

  public readonly popularPlaces = [1, 2, 3].map((n) => ({
    title: `Название ${n}`,
    image: `/для 4 блока сайта ${n}.png`,
  }));

  public readonly blogCards = [
    'Красивая Италия, какая она в реальности?',
    'Долой сомнения! Весь мир открыт для вас!',
    'Как подготовиться к путешествию в одиночку?',
    'Индия ... летим?',
  ].map((title, index) => ({
    id: index + 1,
    title,
    text: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
  }));

  public constructor() {
    this.lastVisit = this.storage.get<string>('lastVisit') ?? 'Первое посещение';
    this.storage.set<string>('lastVisit', new Date().toLocaleString());
    this.visitCount = (this.storage.get<number>('visitCount') ?? 0) + 1;
    this.storage.set<number>('visitCount', this.visitCount);
  }
}
