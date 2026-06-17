import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Produto } from '../../shared/produto.model';
import { ProdutoService } from '../../shared/produto.service';

@Component({
  selector: 'app-produto-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="page-header">
      <a routerLink="/produtos" class="voltar">← Voltar</a>
      <h2>{{ editando ? 'Editar Produto' : 'Novo Produto' }}</h2>
    </div>

    <div *ngIf="mensagem" class="alerta" [class.erro]="isErro">
      {{ mensagem }}
    </div>

    <form class="form-card" (ngSubmit)="salvar()">

      <div class="campo">
        <label for="nome">Nome do Produto</label>
        <input
          id="nome"
          type="text"
          [(ngModel)]="produto.nome"
          name="nome"
          placeholder="Ex: Notebook Dell"
          required
        />
      </div>

      <div class="campo">
        <label for="preco">Preço (R$)</label>
        <input
          id="preco"
          type="number"
          [(ngModel)]="produto.preco"
          name="preco"
          placeholder="Ex: 1500.00"
          min="0"
          step="0.01"
          required
        />
      </div>

      <div class="acoes">
        <button type="submit" class="btn-salvar" [disabled]="salvando">
          {{ salvando ? 'Salvando...' : (editando ? 'Atualizar' : 'Cadastrar') }}
        </button>
        <a routerLink="/produtos" class="btn-cancelar">Cancelar</a>
      </div>

    </form>
  `,
  styles: [`
    .page-header { display: flex; align-items: center; gap: 16px; margin-bottom: 24px; }
    h2 { margin: 0; font-size: 22px; }
    .voltar { color: #64748b; text-decoration: none; font-size: 14px; }
    .voltar:hover { color: #1e293b; }
    .alerta { padding: 12px 16px; border-radius: 6px; margin-bottom: 16px;
              background: #dcfce7; color: #166534; }
    .alerta.erro { background: #fee2e2; color: #991b1b; }
    .form-card { background: white; border: 1px solid #e2e8f0; border-radius: 10px;
                  padding: 28px; max-width: 480px; }
    .campo { margin-bottom: 20px; }
    label { display: block; font-size: 14px; font-weight: 500; color: #374151;
            margin-bottom: 6px; }
    input { width: 100%; padding: 10px 12px; border: 1px solid #d1d5db;
            border-radius: 6px; font-size: 15px; box-sizing: border-box; }
    input:focus { outline: none; border-color: #3b82f6;
                   box-shadow: 0 0 0 3px rgba(59,130,246,0.15); }
    .acoes { display: flex; gap: 12px; margin-top: 8px; }
    .btn-salvar { background: #3b82f6; color: white; border: none;
                   padding: 10px 24px; border-radius: 6px; font-size: 15px;
                   cursor: pointer; }
    .btn-salvar:hover:not(:disabled) { background: #2563eb; }
    .btn-salvar:disabled { opacity: 0.6; cursor: default; }
    .btn-cancelar { color: #64748b; text-decoration: none; padding: 10px 16px;
                     font-size: 15px; border-radius: 6px; border: 1px solid #e2e8f0; }
    .btn-cancelar:hover { background: #f8fafc; }
  `]
})
export class ProdutoFormComponent implements OnInit {
  produto: Produto = { nome: '', preco: 0 };
  editando = false;
  salvando = false;
  mensagem = '';
  isErro = false;

  constructor(
    private produtoService: ProdutoService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Verifica se veio com um ID na rota (modo edição)
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editando = true;
      this.produtoService.buscarPorId(+id).subscribe({
        next: (dados) => this.produto = dados,
        error: () => {
          this.mensagem = 'Produto não encontrado.';
          this.isErro = true;
        }
      });
    }
  }

  salvar(): void {
    if (!this.produto.nome || this.produto.preco == null) {
      this.mensagem = 'Preencha todos os campos.';
      this.isErro = true;
      return;
    }

    this.salvando = true;

    if (this.editando && this.produto.id) {
      // PUT
      this.produtoService.atualizar(this.produto.id, this.produto).subscribe({
        next: () => this.router.navigate(['/produtos']),
        error: () => {
          this.mensagem = 'Erro ao atualizar produto.';
          this.isErro = true;
          this.salvando = false;
        }
      });
    } else {
      // POST
      this.produtoService.criar(this.produto).subscribe({
        next: () => this.router.navigate(['/produtos']),
        error: () => {
          this.mensagem = 'Erro ao cadastrar produto.';
          this.isErro = true;
          this.salvando = false;
        }
      });
    }
  }
}
