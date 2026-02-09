import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BlogService, BlogPost } from '../../services/blog';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './blog.html',
  styleUrls: ['./blog.scss'],
})
export class Blog implements OnInit {
  posts: BlogPost[] = [];
  filtered: BlogPost[] = [];
  paged: BlogPost[] = [];

  categories: string[] = [];
  selectedCategory: string = 'ALL';

  search = '';
  view: 'grid' | 'list' = 'grid';

  page = 1;
  pageSize = 6;
  pages: number[] = [];

  loading = true;
  private dataLoaded = false;

  constructor(
    private blog: BlogService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      const cat = params['category'];
      this.selectedCategory = cat ? String(cat) : 'ALL';
      this.page = 1;

      if (this.dataLoaded) {
        this.applyFilters();
      }
    });

    this.blog.getAllPosts().subscribe({
      next: (data) => {
        this.posts = data || [];
        this.categories = Array.from(new Set(this.posts.map((p) => p.category))).filter(Boolean);
        this.loading = false;
        this.dataLoaded = true;

        this.applyFilters();
      },
      error: (e) => {
        console.error(e);
        this.loading = false;
      },
    });
  }

  setCategory(c: string) {
    this.selectedCategory = c;
    this.page = 1;

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: c === 'ALL' ? { category: null } : { category: c },
      queryParamsHandling: 'merge',
      replaceUrl: false,
    });
    if (this.dataLoaded) {
      this.applyFilters();
    }
  }

  applyFilters() {
    const q = this.search.trim().toLowerCase();

    this.filtered = this.posts.filter((p) => {
      const matchCategory =
        this.selectedCategory === 'ALL' || p.category === this.selectedCategory;

      const matchSearch =
        !q ||
        (p.title || '').toLowerCase().includes(q) ||
        (p.excerpt || '').toLowerCase().includes(q) ||
        p.tags?.some((t) => String(t).toLowerCase().includes(q));

      return matchCategory && matchSearch;
    });

    this.buildPagination();
  }

  buildPagination() {
    const totalPages = Math.max(1, Math.ceil(this.filtered.length / this.pageSize));
    this.pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    this.page = Math.min(this.page, totalPages);

    const start = (this.page - 1) * this.pageSize;
    this.paged = this.filtered.slice(start, start + this.pageSize);
  }

  setPage(n: number) {
    this.page = n;
    this.buildPagination();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  
  onSearchChange() {
    this.page = 1;
    this.applyFilters();
  }
}
