import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { DOCUMENT } from '@angular/common';
import { LoaderService } from '../../services/loader.service';
import { Subscription } from 'rxjs';
@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss',
})
export class LoaderComponent {
 public readonly loader = inject(LoaderService);
  private readonly document = inject(DOCUMENT);
  private subscription?: Subscription;

  constructor() {
    this.subscription = this.loader.isLoading$.subscribe((isLoading) => {
      this.document.body.classList.toggle('body-scroll', isLoading);
    });
  }
}
