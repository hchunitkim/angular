import { DatePipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';


// import { CrisisList } from './crisis-list/crisis-list';
// import { HeroesList } from './heroes-list/heroes-list';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet, DatePipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-router-sampleNew 4 Chun');
  currentDate: Date = new Date();
}
