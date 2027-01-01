import './practice-ts/task01';
import './practice-ts/task02';
import './practice-ts/task03';
import './practice-ts/task04';
import './practice-ts/task05';
import './practice-ts/task06';
import './practice-ts/task07';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
