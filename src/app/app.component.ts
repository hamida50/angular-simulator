import './training';
import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { MessageComponent } from './components/message/message.component';
import { LoaderComponent } from './components/loader/loader.component';
import { LoaderService } from './services/loader.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, MessageComponent, LoaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  public isLoading: boolean = true;
  private readonly loader: LoaderService = inject(LoaderService);

    public ngOnInit(): void {
    setTimeout(() => (this.isLoading = false), 2000);

    // ПРОВЕРКА, потом удалить
    setTimeout(() => this.loader.showLoader(), 3000);
    setTimeout(() => this.loader.hideLoader(), 7000);
  }
}
