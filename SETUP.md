# MVP Plataforma de Livros Infantis

## Contexto
Usar PageShell composites da Paris Group para criar MVP profissional de plataforma de livros infantis.

## Páginas MVP

1. **ListPage - Catálogo de Livros**
   - Search por título, autor
   - Filtro por idade recomendada
   - Filtro por categoria
   - Sort por data, popularidade
   - View toggle: table vs cards
   - Actions: Ver, Editar (admin), Favoritar

2. **DetailPage - Detalhe do Livro**
   - Capa, título, autor, sinopse
   - Dados: páginas, ano, ilustrador
   - Seções: Sobre, Resenhas, Livros Relacionados
   - Quick Actions: Ler, Favoritar, Compartilhar

3. **FormPage - Criar/Editar Livro (Admin)**
   - Campos: Título, autor, sinopse, categoria, idade mín/máx
   - Upload de capa
   - Auto-save

4. **DashboardPage - Admin Dashboard**
   - KPIs: Total livros, Usuários, Reads, Favoritos
   - Gráfico: Livros mais lidos (últimos 30 dias)
   - Atividade recente
   - Quick actions

## Composites Usados
- ListPage (catálogo)
- DetailPage (livro individual)
- FormPage (admin)
- DashboardPage (admin)

## Domain Modules
Criar `src/domain/` com:
- `books/` — components do livro
- `reviews/` — components de resenhas
- `users/` — components de usuário

## Padrão de Código
- Data: `src/data/` (queries, mutations)
- Hooks: `src/hooks/domain/` (business logic)
- Pages: `src/pages/` (thin adapters)

## Estrutura do Projeto
```
infantile-books-mvp/
├── src/
│   ├── app/
│   ├── components/
│   │   └── domain/
│   │       ├── books/
│   │       ├── reviews/
│   │       └── users/
│   ├── data/
│   ├── hooks/
│   │   └── domain/
│   └── pages/
├── pageshell-catalog.md
└── package.json
```
