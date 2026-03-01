import { AfterViewInit, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeComponent } from './feature/home-component/home-component';
import { Other1 } from './feature/other1/other1';
import { Other2 } from './feature/other2/other2';
import { Other3 } from './feature/other3/other3';
import { Other4 } from './feature/other4/other4';

@Component({
  selector: 'app-root',
  imports: [HomeComponent, Other1, Other2, Other3, Other4],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements AfterViewInit{
  protected readonly title = signal('TinyRacoonStudio');

  ngAfterViewInit() {
    const loader = document.getElementById('app-loader');
    if (loader) {
      loader.remove();
    }
  }
}
