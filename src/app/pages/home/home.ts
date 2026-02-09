import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BlogService, BlogPost } from '../../services/blog';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  loadingFeatured = true;

  posts: BlogPost[] = [];
  featuredPosts: BlogPost[] = [];

  constructor(private blogService: BlogService) {}

  ngOnInit(): void {
    this.blogService.getAllPosts().subscribe({
      next: (data: BlogPost[]) => {
        this.posts = data ?? [];
        this.featuredPosts = this.posts
          .filter(p => p.featured)
          .slice(0, 3);

        this.loadingFeatured = false;
      },
      error: (err: any) => {
        console.error('Failed to load posts.json', err);
        this.loadingFeatured = false;
      }
    });
  }
}
