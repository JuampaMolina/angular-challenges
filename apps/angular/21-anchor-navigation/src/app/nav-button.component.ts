/* eslint-disable @angular-eslint/component-selector */
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'nav-button',
  template: `
    <a [routerLink]="route()" [fragment]="fragment()">
      <ng-content />
    </a>
  `,
  styles: `
    :host {
      @apply m-2 block w-fit rounded-md border border-red-500 p-4;
    }
  `,
  imports: [RouterLink],
})
export class NavButtonComponent {
  route = input('');
  fragment = input<string | undefined>(undefined);
}
