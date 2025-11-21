import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page').then(m => m.LoginPage)
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register/register.page').then(m => m.RegisterPage)
  },
  {
    path: 'feed',
    loadComponent: () =>
      import('./pages/feed/feed.page').then(m => m.FeedPage)
  },
  {
    path: 'new-post',
    loadComponent: () =>
      import('./pages/new-post/new-post.page').then(m => m.NewPostPage)
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./pages/profile/profile.page').then(m => m.ProfilePage)
  }
];
