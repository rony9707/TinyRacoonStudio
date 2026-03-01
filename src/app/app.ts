import { AfterViewInit, Component, signal } from '@angular/core';
import { HomeComponent } from './feature/home-component/home-component';
import { Other1 } from './feature/other1/other1';
import { Other2 } from './feature/other2/other2';
import { Other3 } from './feature/other3/other3';

@Component({
  selector: 'app-root',
  imports: [HomeComponent, Other1, Other2, Other3],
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
