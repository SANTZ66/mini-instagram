import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';

import { ApiService } from '../../services/api';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    RouterModule
  ]
})
export class RegisterPage {

  name = '';
  username = '';
  email = '';
  password = '';
  confirmPassword = '';
  loading = false;

  constructor(
    private api: ApiService,
    private router: Router
  ) {}

  onSubmit() {
    if (!this.name || !this.username || !this.email || !this.password) {
      alert('Completa nombre, usuario, correo y contrasena');
      return;
    }

    if (this.password !== this.confirmPassword) {
      alert('Las contrasenas no coinciden');
      return;
    }

    this.loading = true;

    const payload = {
      name: this.name,
      username: this.username,
      email: this.email,
      password: this.password,
      password_confirmation: this.confirmPassword
    };

    this.api.register(payload).subscribe({
      next: (res) => {
        console.log('Respuesta register:', res);

        // Si el backend devuelve token directo tras registrar
        if (res?.token) {
          this.api.setToken(res.token);
          this.loading = false;
          this.router.navigate(['/feed']);
          return;
        }

        // Si no devuelve token, probamos a iniciar sesion automaticamente
        this.api.login({ email: this.email, password: this.password }).subscribe({
          next: (loginRes) => {
            console.log('Login tras registro:', loginRes);
            if (loginRes?.token) {
              this.api.setToken(loginRes.token);
              this.router.navigate(['/feed']);
            } else {
              alert('Cuenta creada. Inicia sesion manualmente.');
              this.router.navigate(['/login']);
            }
            this.loading = false;
          },
          error: (loginErr) => {
            console.error('Error al hacer login tras registro:', loginErr);
            this.loading = false;
            alert('Cuenta creada, pero falla el login automatico. Intenta iniciar sesion manualmente.');
            this.router.navigate(['/login']);
          }
        });
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        let msg = 'Error al registrar. Revisa los datos.';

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

  goToLogin() {
    this.router.navigate(['/login']);
  }

}
