import { ChangeDetectionStrategy, Component, ElementRef, HostListener, Input, ViewChild } from '@angular/core';

@Component({
  selector: 'app-video-player',
  imports: [],
  templateUrl: './video-player.html',
  styleUrl: './video-player.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VideoPlayer {
  @Input() videoUrl!: string;
  @Input() onClose!: () => void;

  @ViewChild('video') videoRef!: ElementRef<HTMLVideoElement>;

  ngAfterViewInit() {
    this.videoRef.nativeElement.play();
  }

  @HostListener('document:keydown.escape')
  handleEscape() {
    this.close();
  }

  close() {
    this.videoRef.nativeElement.pause();
    this.onClose();
  }
}
