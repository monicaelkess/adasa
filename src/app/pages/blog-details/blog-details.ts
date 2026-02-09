import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { BlogService, BlogPost } from '../../services/blog';
import { Subscription } from 'rxjs';

type Block = { type: 'h2' | 'p'; text: string; id?: string };
type TocItem = { id: string; title: string; index: number };

@Component({
  selector: 'app-blog-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './blog-details.html',
  styleUrl: './blog-details.scss',
})
export class BlogDetails implements OnInit, OnDestroy {
  post?: BlogPost;
  loading = true;

  blocks: Block[] = [];
  toc: TocItem[] = [];

  relatedPosts: BlogPost[] = [];

  private sub?: Subscription;

  constructor(private route: ActivatedRoute, private blog: BlogService) {}

  ngOnInit(): void {
    this.sub = this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));
      if (!id) {
        this.post = undefined;
        this.loading = false;
        this.blocks = [];
        this.toc = [];
        this.relatedPosts = [];
        return;
      }

      this.loadPost(id);
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  private loadPost(id: number): void {
    this.loading = true;

    this.blog.getPostById(id).subscribe({
      next: (p) => {
        this.post = p;
        this.loading = false;

        if (p?.content) {
          const parsed = this.parseMarkdown(p.content);
          this.blocks = parsed.blocks;
          this.toc = parsed.toc;
        } else {
          this.blocks = [];
          this.toc = [];
        }

        this.loadRelatedPosts();

        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      error: (err) => {
        console.error('Failed to load post', err);
        this.loading = false;
        this.post = undefined;
        this.blocks = [];
        this.toc = [];
        this.relatedPosts = [];
      },
    });
  }

  private loadRelatedPosts(): void {
    if (!this.post) return;

    this.blog.getAllPosts().subscribe({
      next: (all) => {
        const current = this.post!;
        const sameCategory = all.filter(
          (x) => x.id !== current.id && x.category === current.category
        );
        const others = all.filter(
          (x) => x.id !== current.id && x.category !== current.category
        );

        this.relatedPosts = [...sameCategory, ...others].slice(0, 3);
      },
      error: (err) => {
        console.error('Failed to load related posts', err);
        this.relatedPosts = [];
      },
    });
  }

  goToSection(e: Event, id: string): void {
    e.preventDefault();

    const el = document.getElementById(id);
    if (!el) return;

    const offset = window.innerWidth < 992 ? 90 : 120;
    const rawTarget = el.getBoundingClientRect().top + window.scrollY - offset;

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const target = Math.max(0, Math.min(rawTarget, maxScroll));

    window.scrollTo({ top: target, behavior: 'smooth' });

    setTimeout(() => {
      const el2 = document.getElementById(id);
      if (!el2) return;

      const adjust = el2.getBoundingClientRect().top - offset;
      if (Math.abs(adjust) > 6) {
        window.scrollBy({ top: adjust, behavior: 'smooth' });
      }
    }, 450);
  }

  private parseMarkdown(md: string): { blocks: Block[]; toc: TocItem[] } {
    const blocks: Block[] = [];
    const toc: TocItem[] = [];

    const lines = md.split('\n').map((l) => l.trim());
    let sectionIndex = 0;

    for (const line of lines) {
      if (!line) continue;

      const h2Match = line.match(/^##\s*(.+)$/);
      if (h2Match) {
        const title = h2Match[1].trim();
        const id = `section-${sectionIndex}`;

        blocks.push({ type: 'h2', text: title, id });
        toc.push({ id, title, index: sectionIndex + 1 });

        sectionIndex++;
        continue;
      }

      blocks.push({ type: 'p', text: line });
    }

    return { blocks, toc };
  }
}
