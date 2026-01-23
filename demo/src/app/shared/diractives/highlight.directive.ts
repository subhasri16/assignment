import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class HighlightDirective {

  constructor( private el : ElementRef ) { }

  @HostListener('mouseenter') OnMouseEnter () {
    this.el.nativeElement.style.background = 'yellow'
  }

  @HostListener('mouseLeave') OnMouseLeave () {
    this.el.nativeElement.style.background = null
  }
}
