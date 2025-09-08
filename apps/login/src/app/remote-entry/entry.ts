import { Component } from '@angular/core';
import { NxWelcome } from './nx-welcome';
import { effect, signal } from '@angular/core';


@Component({
  imports: [NxWelcome],
  selector: 'app-login-entry',
  template: `<app-nx-welcome></app-nx-welcome>`,
})

export class RemoteEntry {
  count = signal(0);

  constructor() {
    effect(() => {
      console.log('Count changed:', this.count());
    });
  }

  increment() {
    this.count.update(c => c + 1);
  }
}

