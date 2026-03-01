import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  inject,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import { Objectives } from './objectives/objectives';

@Component({
  selector: 'app-other1',
  imports: [Objectives],
  templateUrl: './other1.html',
  styleUrl: './other1.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Other1 implements AfterViewInit, OnDestroy {
  @ViewChild('headingRef') headingRef!: ElementRef;

  headingVisible = false;

  private observer!: IntersectionObserver;

  private cd = inject(ChangeDetectorRef);

  ngAfterViewInit() {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === this.headingRef.nativeElement) {
            this.headingVisible = entry.isIntersecting;
            this.cd.markForCheck();
          }
        });
      },
      { threshold: 0.3 },
    );

    this.observer.observe(this.headingRef.nativeElement);
  }

  ngOnDestroy() {
    this.observer.disconnect();
  }
}
