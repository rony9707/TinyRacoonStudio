import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ScrollService } from '../../core/services/scrollService/scroll-service';
import { NgStyle } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { VideoPlayer } from "./video-player/video-player";

@Component({
  selector: 'app-home-component',
  imports: [NgStyle, VideoPlayer],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements OnInit {
  private scroll = inject(ScrollService);

  scale = signal<number>(1);
  opacity_background_image = signal<number>(1);
  scrollY = toSignal(this.scroll.scrollY$, { initialValue: 0 });

  getOpacity(delay: number): number {
    const y = this.scrollY();
    const value = 1 - (y - delay) / 400;
    return Math.min(1, Math.max(0, value));
  }

  ngOnInit() {
    this.scroll.scrollY$.subscribe((y) => {
      this.scale.set(1 + y / 800);
      this.opacity_background_image.set(Math.max(0, 1 - y / 600));
    });
  }

  showVideo = false;

  openVideo() {
    this.showVideo = true;
  }

  closeVideo = () => {
    this.showVideo = false;
  };
}
