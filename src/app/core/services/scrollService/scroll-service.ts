import { Injectable } from '@angular/core';
import { BehaviorSubject, fromEvent, map, throttleTime } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ScrollService {
  public scrollY$ = new BehaviorSubject<number>(0);

  constructor() {
    fromEvent(window, 'scroll')
      .pipe(
        throttleTime(10),
        map(() => window.scrollY),
      )
      .subscribe(this.scrollY$);
  }
}
