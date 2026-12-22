import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  isConnected: boolean = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.isConnected = !!sessionStorage.getItem('token');
  }

  logOut(): void {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('role');
    this.isConnected = false;
    this.router.navigate(['/']);
  }
}
