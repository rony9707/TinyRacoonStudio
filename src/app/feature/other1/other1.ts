import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { ScrollService } from '../../core/services/scrollService/scroll-service';
import { Subscription } from 'rxjs';
import { Objectives } from './objectives/objectives';

@Component({
  selector: 'app-other1',
  imports: [Objectives],
  templateUrl: './other1.html',
  styleUrl: './other1.css',
})
export class Other1 implements AfterViewInit, OnDestroy {
  @ViewChild('headingRef') headingRef!: ElementRef;

  headingVisible = false;

  private observer!: IntersectionObserver;

  ngAfterViewInit() {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === this.headingRef.nativeElement) {
            this.headingVisible = entry.isIntersecting;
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
