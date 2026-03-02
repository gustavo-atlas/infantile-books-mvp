'use client';

import { FieldConfig, UnifiedActionConfig, Book } from '@/types';
import { useBooksList } from '@/hooks/domain/useBooks';
import { PageBookCard } from '@/components/domain/books/PageBookCard';

/**
 * Página de catálogo de livros
 * Usa ListPage composite do PageShell
 * 
 * Em produção, seria:
 * import { ListPage } from '@parisgroup-ai/pageshell';
 * 
 * Para este MVP, renderizamos uma versão simplificada
 */

// Field config - defines table columns and card slots
const fields: FieldConfig<Book>[] = [
  {
    key: 'title',
    label: 'Título',
    valueType: 'text',
    cardSlot: 'title',
    searchable: true,
    tableConfig: { sortable: true },
  },
  {
    key: 'author',
    label: 'Autor',
    valueType: 'text',
    searchable: true,
    tableConfig: { sortable: true },
  },
  {
    key: 'category',
    label: 'Categoria',
    valueType: 'badge',
    filterable: true,
    cardSlot: 'badge',
  },
  {
    key: 'minAge' as keyof Book,
    label: 'Idade Recomendada',
    valueType: 'number',
    filterable: true,
  },
  {
    key: 'rating',
    label: 'Avaliação',
    valueType: 'rating',
    tableConfig: { sortable: true },
  },
  {
    key: 'readCount',
    label: 'Leituras',
    valueType: 'number',
    tableConfig: { sortable: true, hiddenOnMobile: true },
  },
];

// Actions for each book
const actions: UnifiedActionConfig<Book>[] = [
  {
    label: 'Ver Detalhe',
    icon: 'eye',
    href: (book) => `/books/${book.id}`,
  },
  {
    label: 'Editar',
    icon: 'pencil',
    href: (book) => `/books/${book.id}/edit`,
  },
  {
    label: 'Favoritar',
    icon: 'heart',
    onClick: (book) => {
      console.log('Favoritar:', book.id);
    },
  },
];

export default function BooksPage() {
  const {
    books,
    loading,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedAgeGroup,
    setSelectedAgeGroup,
    sortBy,
    setSortBy,
    categories,
    totalCount,
  } = useBooksList();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando livros...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Catálogo de Livros Infantis</h1>
          <p className="mt-2 text-gray-600">Descubra histórias mágicas para crianças de todas as idades</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4 rounded-lg bg-white p-6 shadow-sm">
          {/* Search */}
          <div>
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
              Buscar por título ou autor
            </label>
            <input
              id="search"
              type="text"
              placeholder="Digite o nome do livro ou autor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                Categoria
              </label>
              <select
                id="category"
                value={selectedCategory || ''}
                onChange={(e) => setSelectedCategory(e.target.value || null)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              >
                <option value="">Todas as categorias</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Age Group */}
            <div>
              <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-2">
                Idade Recomendada
              </label>
              <select
                id="age"
                value={selectedAgeGroup || ''}
                onChange={(e) => setSelectedAgeGroup(e.target.value || null)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              >
                <option value="">Todas as idades</option>
                <option value="3-5">3-5 anos</option>
                <option value="6-8">6-8 anos</option>
                <option value="9-12">9-12 anos</option>
                <option value="13+">13+ anos</option>
              </select>
            </div>

            {/* Sort */}
            <div>
              <label htmlFor="sort" className="block text-sm font-medium text-gray-700 mb-2">
                Ordenar por
              </label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              >
                <option value="date">Mais Recentes</option>
                <option value="popularity">Mais Populares</option>
                <option value="rating">Melhor Avaliados</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-6">
          <p className="text-sm text-gray-600">
            {totalCount} livro{totalCount !== 1 ? 's' : ''} encontrado{totalCount !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Grid of Books */}
        {totalCount === 0 ? (
          <div className="rounded-lg border-2 border-dashed border-gray-300 bg-white p-12 text-center">
            <p className="text-gray-600">Nenhum livro encontrado com os filtros selecionados.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {books.map((book) => (
              <div key={book.id} className="group cursor-pointer">
                <PageBookCard book={book} variant="card" />
                <div className="mt-3 flex gap-2">
                  {actions.map((action) => (
                    <button
                      key={action.label}
                      onClick={() => {
                        if (action.href) {
                          window.location.href = action.href(book);
                        } else if (action.onClick) {
                          action.onClick(book);
                        }
                      }}
                      className="text-xs px-3 py-1.5 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
