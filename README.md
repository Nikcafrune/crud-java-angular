# CRUD Angular + Java Spring Boot

## Estrutura do Projeto

```
crud-projeto/
├── backend/          ← Projeto Java (indicado abrir no IntelliJ)
└── frontend/         ← Projeto Angular (indicado abrir no terminal VSCode)
```

---

## ▶ Rodando o Back-End (Java/Spring Boot)

### 1. Abrir no IntelliJ
- Abra o IntelliJ IDEA
- File → Open → selecione a pasta `backend/`
- Aguarde o Maven baixar as dependências

### 2. Rodar a aplicação
- Abra o arquivo `src/main/java/com/crud/demo/DemoApplication.java`
- Clique no botão ▶ verde ao lado da classe
- Ou use o menu: Run → Run 'DemoApplication'

### 3. Confirmar que está rodando
Acesse no navegador: http://localhost:8080/api/produtos
Deve retornar um JSON com 3 produtos de exemplo.

---

## ▶ Rodando o Front-End (Angular)

### Pré-requisito: Node.js instalado
Baixe em: https://nodejs.org (versão LTS)

### 1. Instalar dependências
```bash
cd frontend
npm install
```

### 2. Iniciar o servidor de desenvolvimento
```bash
npm start
```

### 3. Acessar no navegador
http://localhost:4200

---

## 🔌 Como funciona a comunicação

```
Angular (porta 4200)  →  Spring Boot (porta 8080)
      |                         |
  HTTP Client              REST Controller
  ProdutoService           /api/produtos
```

O `@CrossOrigin` no Controller Java libera o Angular acessar a API.

---

## 📋 Endpoints da API

| Método | URL                    | Ação             |
|--------|------------------------|------------------|
| GET    | /api/produtos          | Lista todos      |
| GET    | /api/produtos/{id}     | Busca por ID     |
| POST   | /api/produtos          | Cria novo        |
| PUT    | /api/produtos/{id}     | Atualiza         |
| DELETE | /api/produtos/{id}     | Remove           |

---

## 📚 Conceitos do Angular usados

| Conceito         | Onde está                          |
|------------------|------------------------------------|
| HTTP Client      | `produto.service.ts`               |
| Data Binding     | `[(ngModel)]` no formulário        |
| Service          | `produto.service.ts`               |
| Angular Routes   | `app.routes.ts`                    |
| Formulário       | `produto-form.component.ts`        |
| Route params (ID)| `ActivatedRoute` no form component |
