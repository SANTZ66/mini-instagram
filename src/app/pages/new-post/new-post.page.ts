import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';

import { ApiService } from '../../services/api';

@Component({
  selector: 'app-new-post',
  standalone: true,
  templateUrl: './new-post.page.html',
  styleUrls: ['./new-post.page.scss'],
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    RouterModule
  ]
})
export class NewPostPage {

  caption = '';
  imageFile: File | null = null;
  loading = false;

  constructor(
    private api: ApiService,
    private router: Router
  ) {}

  onFileChange(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.imageFile = file;
      console.log('Imagen seleccionada:', file.name);
    }
  }

  onSubmit() {
    if (!this.caption && !this.imageFile) {
      alert('Escribe un texto o selecciona una imagen');
      return;
    }

    const formData = new FormData();
    formData.append('caption', this.caption);

    // 👇 ajusta el nombre del campo según la API del profe:
    // suele ser "image" o "photo". Prueba primero con "image".
    if (this.imageFile) {
      formData.append('image', this.imageFile);
    }

    this.loading = true;

    this.api.createPost(formData).subscribe({
      next: (res) => {
        console.log('Respuesta crear post:', res);
        this.loading = false;
        // Volver al feed
        this.router.navigate(['/feed']);
      },
      error: (err) => {
        this.loading = false;
        console.error('Error crear post:', err);
        alert('Error al crear el post (revisa los campos o la API).');
      }
    });
  }

  goBack() {
    this.router.navigate(['/feed']);
  }
}
