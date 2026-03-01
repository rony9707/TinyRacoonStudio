import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  QueryList,
  ViewChildren,
} from '@angular/core';
import { ObjDesc } from "./obj-desc/obj-desc";

@Component({
  selector: 'app-objectives',
  imports: [ObjDesc],
  templateUrl: './objectives.html',
  styleUrl: './objectives.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Objectives implements AfterViewInit, OnDestroy {
  @ViewChildren('reveal') revealElements!: QueryList<ElementRef>;

  private observer!: IntersectionObserver;

  ngAfterViewInit() {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('show');
            }, 300);
          } else {
            setTimeout(() => {
              entry.target.classList.remove('show');
            }, 300);
          }
        });
      },
      {
        threshold: 0.3,
      },
    );

    this.revealElements.forEach((el) => {
      this.observer.observe(el.nativeElement);
    });
  }

  ngOnDestroy() {
    this.observer.disconnect();
  }
}
