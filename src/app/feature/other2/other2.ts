import { ChangeDetectionStrategy, Component, ElementRef, QueryList, ViewChildren } from '@angular/core';

@Component({
  selector: 'app-other2',
  imports: [],
  templateUrl: './other2.html',
  styleUrl: './other2.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Other2 {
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
