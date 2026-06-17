import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Produto } from '../../shared/produto.model';
import { ProdutoService } from '../../shared/produto.service';

@Component({
  selector: 'app-produto-lista',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-header">
      <h2>Lista de Produtos</h2>
      <span class="badge">{{ produtos.length }} registros</span>
    </div>

    <div *ngIf="mensagem" class="alerta" [class.erro]="isErro">
      {{ mensagem }}
    </div>

    <div *ngIf="carregando" class="loading">Carregando...</div>

    <table *ngIf="!carregando">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nome</th>
          <th>Preço</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let produto of produtos">
          <td>{{ produto.id }}</td>
          <td>{{ produto.nome }}</td>
          <td>{{ produto.preco | currency:'BRL' }}</td>
          <td class="acoes">
            <a [routerLink]="['/produtos/editar', produto.id]" class="btn-editar">Editar</a>
            <button (click)="deletar(produto.id!)" class="btn-deletar">Excluir</button>
          </td>
        </tr>
        <tr *ngIf="produtos.length === 0">
          <td colspan="4" style="text-align:center; color:#94a3b8">
            Nenhum produto cadastrado.
          </td>
        </tr>
      </tbody>
    </table>
  `,
  styles: [`
    .page-header { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; }
    h2 { margin: 0; font-size: 22px; }
    .badge { background: #e2e8f0; padding: 4px 10px; border-radius: 20px; font-size: 13px; }
    .alerta { padding: 12px 16px; border-radius: 6px; margin-bottom: 16px;
              background: #dcfce7; color: #166534; }
    .alerta.erro { background: #fee2e2; color: #991b1b; }
    .loading { color: #64748b; }
    table { width: 100%; border-collapse: collapse; }
    th { background: #f8fafc; text-align: left; padding: 12px 16px;
         font-size: 13px; color: #64748b; border-bottom: 2px solid #e2e8f0; }
    td { padding: 14px 16px; border-bottom: 1px solid #f1f5f9; }
    tr:hover td { background: #f8fafc; }
    .acoes { display: flex; gap: 8px; }
    .btn-editar { color: #3b82f6; text-decoration: none; font-size: 14px;
                  padding: 4px 10px; border-radius: 4px; border: 1px solid #bfdbfe; }
    .btn-editar:hover { background: #eff6ff; }
    .btn-deletar { color: #ef4444; background: none; border: 1px solid #fecaca;
                   padding: 4px 10px; border-radius: 4px; cursor: pointer; font-size: 14px; }
    .btn-deletar:hover { background: #fef2f2; }
  `]
})
export class ProdutoListaComponent implements OnInit {
  produtos: Produto[] = [];
  carregando = true;
  mensagem = '';
  isErro = false;

  constructor(private produtoService: ProdutoService) {}

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos(): void {
    this.carregando = true;
    this.produtoService.listar().subscribe({
      next: (dados) => {
        this.produtos = dados;
        this.carregando = false;
      },
      error: () => {
        this.mensagem = 'Erro ao conectar com o servidor. Verifique se o back-end está rodando.';
        this.isErro = true;
        this.carregando = false;
      }
    });
  }

  deletar(id: number): void {
    if (!confirm('Deseja realmente excluir este produto?')) return;

    this.produtoService.deletar(id).subscribe({
      next: () => {
        this.mensagem = 'Produto excluído com sucesso!';
        this.isErro = false;
        this.carregarProdutos();
        setTimeout(() => this.mensagem = '', 3000);
      },
      error: () => {
        this.mensagem = 'Erro ao excluir produto.';
        this.isErro = true;
      }
    });
  }
}
