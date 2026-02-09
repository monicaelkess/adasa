import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Blog } from './pages/blog/blog';
import { BlogDetails } from './pages/blog-details/blog-details';
import { AboutComponent } from './pages/about/about';
import { Privacy } from './pages/privacy/privacy';
import { Terms } from './pages/terms/terms';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  { path: 'blogs', component: Blog },
  { path: 'blogs/:id', component: BlogDetails },
  { path: 'blog', redirectTo: 'blogs', pathMatch: 'full' },
  { path: 'about' , component: AboutComponent},
  { path: 'privacy', component: Privacy },
  { path: 'terms', component:Terms},
  { path: '**', component: NotFound },
];
