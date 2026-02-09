import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: { name: string; avatar: string; role: string };
  image: string;
  date: string;
  readTime: string;
  featured: boolean;
  tags: string[];
};

@Injectable({ providedIn: 'root' })
export class BlogService {
  private readonly url = 'assets/data/posts.json';

  constructor(private http: HttpClient) {}

  getAllPosts(): Observable<BlogPost[]> {
    return this.http.get<BlogPost[]>(this.url);
  }
}
