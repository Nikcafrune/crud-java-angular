import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav>
      <span class="brand">📦 CRUD Angular + Java</span>
      <a routerLink="/produtos">Produtos</a>
      <a routerLink="/produtos/novo" class="btn-novo">+ Novo Produto</a>
    </nav>
    <main>
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    nav {
      background: #1e293b;
      color: white;
      padding: 0 24px;
      height: 56px;
      display: flex;
      align-items: center;
      gap: 24px;
    }
    .brand { font-weight: 700; font-size: 18px; margin-right: auto; }
    nav a { color: #94a3b8; text-decoration: none; font-size: 14px; }
    nav a:hover { color: white; }
    .btn-novo {
      background: #3b82f6;
      color: white !important;
      padding: 8px 16px;
      border-radius: 6px;
    }
    main { max-width: 900px; margin: 32px auto; padding: 0 16px; }
  `]
})
export class AppComponent {}
