import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule, NgIf],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  title = 'Se connecter';

  email?: String;
  password?: String;

  logIn() {
    if (!this.email || !this.password) {
      console.log('Informations manquantes');
      return;
    }

    console.log(
      "Tentative de connexion pour l'utilisateur : email = " +
        this.email +
        ' et password : ' +
        this.password,
    );
  }
}
