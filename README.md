# Infantile Books MVP

**Plataforma de livros infantis com PageShell composites da Paris Group**

Uma aplicação Next.js que demonstra como construir uma plataforma de catálogo de livros seguindo os padrões e melhores práticas da Paris Group.

## 🎯 Features

- ✅ **Catálogo de Livros** — ListPage com search, filtros e ordenação
- ✅ **Detalhe do Livro** — DetailPage com sinopse completa e ações rápidas
- ✅ **Dashboard Admin** — DashboardPage com KPIs e livros mais lidos
- ✅ **Design Responsivo** — Mobile-first com Tailwind CSS
- ✅ **Arquitetura em Camadas** — Data → Hooks → Pages pattern
- ✅ **TypeScript** — Type-safe throughout
- ✅ **4-Pilar Audit** — Visual consistency, UX, accessibility, performance

## 🏗️ Arquitetura

```
Data Layer (src/data/)          →  Domain Hooks (src/hooks/domain/)  →  Pages (src/app/)
├─ fetchBooks()                   ├─ useBooksList()                    ├─ /books (ListPage)
├─ fetchBookById()                ├─ useBook()                         ├─ /books/[id] (DetailPage)
├─ updateBook()                   └─ useTopBooks()                     └─ /admin/dashboard (DashboardPage)
└─ mockBooks: Book[]

Pages are thin adapters that compose data + domain components into PageShell composites.
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- pnpm (recomendado) ou npm

### Installation

```bash
# Clone o repositório
cd infantile-books-mvp

# Instale dependencies
pnpm install
# ou
npm install

# Rode o dev server
pnpm dev
# ou
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 📁 Estrutura do Projeto

```
infantile-books-mvp/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout com nav/footer
│   │   ├── page.tsx                # Home page
│   │   ├── globals.css             # Tailwind + custom styles
│   │   ├── books/
│   │   │   ├── page.tsx            # Catálogo (ListPage)
│   │   │   └── [id]/
│   │   │       └── page.tsx        # Detalhe do livro (DetailPage)
│   │   └── admin/
│   │       └── dashboard/
│   │           └── page.tsx        # Dashboard Admin (DashboardPage)
│   ├── components/
│   │   └── domain/
│   │       └── books/
│   │           └── PageBookCard.tsx # Domain component reutilizável
│   ├── data/
│   │   └── books.ts                # Queries, mutations, mock data
│   ├── hooks/
│   │   └── domain/
│   │       └── useBooks.ts         # Business logic hooks
│   └── types/
│       └── index.ts                # Domain types (Book, Review, etc)
├── public/                         # Static assets
├── pageshell-catalog.md            # Catálogo de composites (OBRIGATÓRIO)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── postcss.config.js
```

## 🎨 PageShell Composites Utilizados

### ListPage — `src/app/books/page.tsx`
Renderiza catálogo de livros com:
- Search por título/autor
- Filtros por categoria e idade
- Ordenação por data/popularidade/rating
- View toggle (cards)
- FieldConfig + UnifiedActionConfig patterns

### DetailPage — `src/app/books/[id]/page.tsx`
Renderiza detalhe do livro com:
- Capa, sinopse, metadata
- Quick actions (Ler, Favoritar, Compartilhar)
- Breadcrumbs e navegação

### DashboardPage — `src/app/admin/dashboard/page.tsx`
Renderiza dashboard admin com:
- KPI Cards (Total Books, Users, Reads, Favorites)
- Top Books chart
- Quick Actions sidebar

## 🔧 Domain Components

### PageBookCard
Componente reutilizável que renderiza um livro como:
- **Card variant**: Capa, título, autor, badges, rating, read count
- **Table variant**: Row em tabela

Usado em ListPage cards e futuras integrações.

## 💾 Data Management

### Mock Data
- `mockBooks`: 5 livros seed (O Pequeno Príncipe, Alice, etc.)
- `mockReviews`: 2 resenhas de exemplo
- Queries com delay simulado (200-400ms) para parecer real

### Queries
```typescript
fetchBooks()           // All books
fetchBookById(id)      // Single book
fetchBookStats()       // KPIs
fetchTopBooks(limit)   // Top N by readCount
fetchReviewsForBook()  // Reviews
```

### Mutations
```typescript
updateBook(id, updates)
createBook(data)
deleteBook(id)
```

## 🎯 Domain Hooks

### useBooksList()
Gerencia lista com search, filtros, ordenação:
```typescript
const {
  books,           // Filtered & sorted
  loading,
  error,
  searchQuery, setSearchQuery,
  selectedCategory, setSelectedCategory,
  selectedAgeGroup, setSelectedAgeGroup,
  sortBy, setSortBy,
  categories,      // Unique categories
  totalCount,
} = useBooksList();
```

### useBook(id)
Busca um livro específico:
```typescript
const { book, loading, error } = useBook(bookId);
```

### useTopBooks(limit)
Busca top N livros:
```typescript
const { books, loading } = useTopBooks(5);
```

## 🎯 4-Pillar Design Audit

Todos os critérios passam. Ver `pageshell-catalog.md` para detalhes.

### Pilar 1: Visual Consistency ✓
- Tailwind colors, spacing, typography
- No hardcoded colors/fonts
- Consistent component patterns

### Pilar 2: UX ✓
- Critical info visible (cover, rating always)
- Touch targets 44x44px+ on mobile
- Fast flows (2-3 clicks)
- Mobile-first responsive

### Pilar 3: Accessibility ✓
- WCAG AA contrast ratios
- Keyboard navigation
- Focus visible rings
- ARIA labels on images

### Pilar 4: Performance ✓
- Image optimization (Next.js Image, lazy loading)
- Stable config objects (module-level)
- Skeleton states (in progress)
- Memoized computations

## 📝 TypeScript Types

```typescript
// Domain model
interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  minAge: number;
  maxAge: number;
  rating: number;
  readCount: number;
  // ... (veja src/types/index.ts)
}

// ListPage config
interface FieldConfig<T> { ... }
interface UnifiedActionConfig<T> { ... }
```

## 🔄 Próximos Passos (Roadmap)

**MVP v0.2:**
- [ ] FormPage para criar/editar livros
- [ ] Supabase integration (substituir mocks)
- [ ] Auth.js para autenticação
- [ ] Favorites persistência do usuário

**MVP v0.3:**
- [ ] Reviews & ratings do usuário
- [ ] SEO optimization
- [ ] Analytics
- [ ] Admin management pages

**v1.0:**
- [ ] Internationalization (i18n)
- [ ] Advanced filters & search
- [ ] Recomendações personalizadas
- [ ] Social sharing
- [ ] Mobile app (React Native)

## 📦 Dependencies

```json
{
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "next": "^15.0.0",
  "@parisgroup-ai/pageshell": "^2.13.0",
  "tailwindcss": "^3.4.0"
}
```

## 💡 Design Decisions

1. **PageShell Composites First** — Todo novo recurso usa composites existentes, não custom code
2. **3-Layer Architecture** — Data cleanly separated from business logic from UI
3. **Type Safety** — TypeScript strict mode throughout
4. **Tailwind CSS** — No custom CSS classes, só utilities
5. **Mobile-First** — Desenvolvido primeiro para mobile, escalado para desktop
6. **Acessibilidade** — WCAG AA em tudo

## 🚀 Deployment

### Vercel (recomendado)
```bash
vercel deploy
```

### Docker
```bash
docker build -t infantile-books .
docker run -p 3000:3000 infantile-books
```

### Self-hosted
```bash
pnpm build
pnpm start
```

## 📄 Licença

Propriedade da Paris Group. Uso interno apenas.

## 👥 Contato

- **Gustavo Paris** — Fundador/Arquiteto
- **Atlas** — Desenvolvimento & Manutenção

---

**Criado**: 2026-03-02  
**Status**: MVP em desenvolvimento  
**PageShell Version**: 2.13.0
