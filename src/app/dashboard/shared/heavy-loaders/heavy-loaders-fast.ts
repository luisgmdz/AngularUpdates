import { NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-heavy-loaders-fast',
  imports: [NgClass],
  template: `
  <section [ngClass]="['w-full h-[600px]', cssClass]">
    <ng-content/>
    <!-- Heavy Loader Fast -->
  </section>`,
  styles: ``,
})
export class HeavyLoadersFast {
  @Input({required: true}) cssClass!: string;

  constructor() {
    console.log('HeavyLoadersFast component - CREADO');
  }
}
