import { Component, ElementRef, viewChild, HostListener } from '@angular/core';

@Component({
  selector: 'app-estacion',
  template: '<iframe #estacion src="/estacion/panel.html" title="Estación meteorológica de Marcilla Viva"></iframe>',
  styles: ['iframe { display: block; width: 100%; height: 900px; border: 0; }'],
})
export class EstacionComponent {
  private readonly frame = viewChild<ElementRef<HTMLIFrameElement>>('estacion');

  @HostListener('window:message', ['$event'])
  resizeStation(event: MessageEvent): void {
    const frame = this.frame()?.nativeElement;
    if (!frame || event.origin !== window.location.origin || event.source !== frame.contentWindow) return;
    const message = event.data;
    if (message?.type !== 'marcilla-weather-height' || !Number.isInteger(message.height)) return;
    frame.style.height = Math.min(20_000, Math.max(320, message.height)) + 'px';
  }
}
