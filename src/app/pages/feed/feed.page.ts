import { Component, OnInit } from '@angular/core';
import { CommonModule, NgForOf, NgIf } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

import { ApiService } from '../../services/api';

@Component({
  selector: 'app-feed',
  standalone: true,
  templateUrl: './feed.page.html',
  styleUrls: ['./feed.page.scss'],
  imports: [
    IonicModule,
    CommonModule,
    NgForOf,
    NgIf,
    RouterModule   // 👈 necesario para routerLink="..."
  ]
})
export class FeedPage implements OnInit {

  posts: any[] = [];
  loading = false;

  // IP del backend (sin slash al final)
  backendHost = 'http://20.20.1.145';

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadPosts();
  }

  ionViewWillEnter() {
    this.loadPosts();
  }

  loadPosts() {
    this.loading = true;
    this.api.getPosts().subscribe({
      next: (res) => {
        console.log('Respuesta /posts:', res);

        this.posts = res.data || res;

        this.posts = this.posts.map(post => ({
          ...post,
          _imageUrl: this.getPostImage(post),
          _avatarUrl: this.getUserAvatar(post.user)
        }));

        console.log('Post ejemplo:', this.posts[0]);
        this.loading = false;
      },
      error: (err) => {
        console.error('Error en /posts:', err);
        this.loading = false;
        alert('Error al cargar los posts');
      }
    });
  }

  // 👉 arma la URL de la imagen del post
  getPostImage(post: any): string | null {
    let path =
      post.image_url ||
      post.image ||
      post.photo ||
      post.media ||
      null;

    if (!path) return null;

    // Si ya viene como URL completa
    if (path.startsWith('http://') || path.startsWith('https://')) {
      return path;
    }

    // Si ya trae el host
    if (path.startsWith(this.backendHost)) {
      return path;
    }

    // Asegurar que haya un slash entre host y path
    if (!path.startsWith('/')) {
      path = '/' + path;
    }

    return `${this.backendHost}${path}`;
  }

  // 👉 arma la URL del avatar
  getUserAvatar(user: any): string {
    if (!user) return 'assets/default-avatar.png';

    let path =
      user.avatar_url ||
      user.avatar ||
      user.photo ||
      null;

    if (!path) return 'assets/default-avatar.png';

    if (path.startsWith('http://') || path.startsWith('https://')) {
      return path;
    }

    if (path.startsWith(this.backendHost)) {
      return path;
    }

    if (!path.startsWith('/')) {
      path = '/' + path;
    }

    return `${this.backendHost}${path}`;
  }
}
