import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

export type Author = {
  name: string;
  avatar: string;
  role: string;
};

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: Author;
  image: string;
  date: string;
  readTime: string;
  featured: boolean;
  tags: string[];
};

type PostsResponse = { posts: BlogPost[] };

@Injectable({ providedIn: 'root' })
export class BlogService {
  private readonly url = 'assets/data/posts.json';

  constructor(private http: HttpClient) {}

  getAllPosts(): Observable<BlogPost[]> {
    return this.http.get<PostsResponse>(this.url).pipe(
      map(res => res.posts ?? [])
    );
  }

  getPostById(id: number): Observable<BlogPost | undefined> {
    return this.getAllPosts().pipe(
      map(posts => posts.find(p => p.id === id))
    );
  }
}

