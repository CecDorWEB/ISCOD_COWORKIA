import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { LoginInfo } from '../../models/loginInfo';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, NgIf],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  title = 'Se connecter';

  email?: string;
  password?: string;

  login?: LoginInfo;

  errorMessage: string = '';

  constructor(
    private userService: UserService,
    private router: Router,
  ) {}

  logIn() {
    if (!this.email || !this.password) {
      this.errorMessage = 'Veuillez renseigner tous les champs.';
      return;
    }

    this.login = {
      identifiant: this.email,
      password: this.password,
    };

    this.userService.getToken(this.login).subscribe({
      next: (response) => {
        sessionStorage.setItem('token', response.token);
        sessionStorage.setItem('role', response.role);

        console.log(
          'Utilisateur connecté :',
          response.firstname,
          response.name,
        );

        console.log('Connexion réussie');
        this.errorMessage = '';
        this.router.navigate(['/']);
      },
      error: (error) => {
        if (error.status === 401) {
          this.errorMessage = 'Identifiant ou mot de passe incorrect.';
        } else {
          this.errorMessage = 'Une erreur est survenue. Veuillez réessayer.';
        }
      },
    });
  }
}
