import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

interface Post {
  author: {
    name: string;
    avatar: string;
    role: string;
  };
}

interface PostsResponse {
  posts: Post[];
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  verified: boolean;
  social?: {
    x?: string;
    github?: string;
    linkedin?: string;
  };
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './about.html',
  styleUrls: ['./about.scss'],
})
export class AboutComponent implements OnInit {

  /** header data */
  data = {
    title: 'تعرف على كتابنا',
    subtitle: 'فريقنا',
    description: 'فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.',
  };

  members: TeamMember[] = [];
  loading = true;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http
      .get<PostsResponse>('assets/data/posts.json')
      .subscribe({
        next: (res) => {
          this.members = this.extractAuthors(res.posts);
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.loading = false;
        },
      });
  }

  private extractAuthors(posts: Post[]): TeamMember[] {
    const map = new Map<string, TeamMember>();

    posts.forEach((p) => {
      const a = p.author;
      if (!a || map.has(a.name)) return;

      map.set(a.name, {
        name: a.name,
        role: a.role,
        image: a.avatar,
        verified: true,
        social: {
          x: '#',
          github: '#',
          linkedin: '#',
        },
      });
    });

    return Array.from(map.values());
  }
}
