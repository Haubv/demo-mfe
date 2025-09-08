import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'ng-mf-root',
  imports: [RouterModule],
  template: `
    <h1>Dashboard Host</h1>
    <nav>
      <a routerLink="/">Home</a> |
      <a routerLink="/todo">Todo (remote)</a> |
      <a routerLink="/login">Login (remote)</a>
    </nav>
    <hr />
    <router-outlet></router-outlet>
  `,
})
export class App {}
