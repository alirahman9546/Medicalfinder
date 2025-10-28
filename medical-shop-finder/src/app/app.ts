import { Component, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';  // Import RouterModule, not Router
import { RouterOutlet } from '@angular/router';  // RouterOutlet is a directive, not a component

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],  // Use RouterModule instead of individual Router and RouterOutlet
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('medical-shop-finder');

  constructor(private router: Router) {}

  logout() {
    this.router.navigate(['/login']);
  }
}
