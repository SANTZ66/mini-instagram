import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';

import { ApiService } from '../../services/api';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    RouterModule
  ]
})
export class LoginPage {

  email = '';
  password = '';
  loading = false;

  constructor(
    private api: ApiService,
    private router: Router
  ) {}

  onSubmit() {
    if (!this.email || !this.password) {
      alert('Ingresa correo y contrasena');
      return;
    }

    this.loading = true;

    this.api.login({ email: this.email, password: this.password }).subscribe({
      next: (res) => {
        console.log('Respuesta login:', res);

        const token = res.token;

        if (!token) {
          this.loading = false;
          alert('No se recibio token desde el backend');
          return;
        }

        this.api.setToken(token);
        this.loading = false;
        this.router.navigate(['/feed']);
      },
      error: (err) => {
        console.error(err);
        this.loading = false;

        let msg = 'Error al iniciar sesion. Revisa las credenciales.';
        if (err?.status === 0) {
          msg = 'No se pudo conectar con el backend. Verifica la URL/IP en api.ts';
        } else if (err?.error) {
          if (typeof err.error === 'string') {
            msg = err.error;
          } else if (err.error.message) {
            msg = err.error.message;
          } else if (err.error.error) {
            msg = err.error.error;
          } else {
            msg = JSON.stringify(err.error);
          }
        }

        alert(msg);
      }
    });

  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
