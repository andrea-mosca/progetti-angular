import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appCardEffect]',
})
export class CardEffect {
  constructor(private el:ElementRef, private renderer:Renderer2) {}

  @HostListener("mouseenter")
  onMouseEnter(){
    this.renderer.setStyle(this.el.nativeElement, "transform", "scale(1.05)");

    this.renderer.setStyle(this.el.nativeElement,"transition","transform o.2s ease");
  };

  @HostListener('mouseleave')
  onMouseLeave() {this.renderer.setStyle(this.el.nativeElement,'transform','scale(1)');
  }
}
