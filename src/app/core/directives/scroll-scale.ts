import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appScrollScale]',
})
export class ScrollScale {
  constructor(private el: ElementRef) {}

  ngAfterViewInit(): void {
    const element = this.el.nativeElement;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            element.classList.add('scroll-scale-active');
          }
        });
      },
      {
        threshold: 0.3,
      },
    );

    observer.observe(element);
  }
}
