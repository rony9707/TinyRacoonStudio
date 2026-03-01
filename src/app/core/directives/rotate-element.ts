import { Directive, ElementRef, Renderer2, HostListener } from '@angular/core';

@Directive({
  selector: '[appRotateElement]',
})
export class RotateElement {
  private isRotated = false;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
  ) {
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'transform 0.6s ease');

    this.renderer.setStyle(this.el.nativeElement, 'display', 'inline-block');
  }

  @HostListener('mouseenter')
  onMouseEnter() {
    this.isRotated = true;

    this.renderer.setStyle(this.el.nativeElement, 'transform', 'rotate(360deg)');
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.isRotated = false;

    this.renderer.setStyle(this.el.nativeElement, 'transform', 'rotate(0deg)');
  }
}
