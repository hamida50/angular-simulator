import './training';
import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { MessageComponent } from './components/message/message.component';
import { CitySelectComponent } from '../practice-ts/city-select.component';
import { PracticeCounterComponent } from '../practice-ts/counter.component';
import { TodoListComponent } from '../practice-ts/todo-list.component';
@Component({
  selector: 'app-root',
  imports: [TodoListComponent,PracticeCounterComponent,CitySelectComponent,RouterOutlet, HeaderComponent, FooterComponent, MessageComponent, CitySelectComponent, TodoListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  public isLoading: boolean = true;

  public ngOnInit(): void {
    setTimeout(() => (this.isLoading = false), 2000);
  }
}
