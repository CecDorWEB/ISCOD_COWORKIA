import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  constructor(
    public authService: AuthService,
    private router: Router,
  ) {}

  logOut(): void {
    this.authService.logOut();

    sessionStorage.removeItem('role');

    this.router.navigate(['/']);
  }
}
