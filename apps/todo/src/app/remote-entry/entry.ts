import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterOutlet], // chỉ cần RouterOutlet thôi
  selector: 'app-todo-entry',
  template: `<router-outlet></router-outlet>`,
})
export class RemoteEntry {}
