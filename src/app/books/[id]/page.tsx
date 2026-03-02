'use client';

import Image from 'next/image';
import { useBook } from '@/hooks/domain/useBooks';
import Link from 'next/link';

/**
 * Página de detalhe do livro
 * Usa DetailPage composite do PageShell
 */

export default function BookDetailPage({ params }: { params: { id: string } }) {
  const { book, loading, error } = useBook(params.id);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando livro...</p>
        </div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-600 mb-4">Erro ao carregar o livro</p>
          <Link href="/books" className="text-blue-600 hover:underline">
            Voltar ao catálogo
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-sm text-gray-600">
          <Link href="/books" className="hover:text-gray-900">
            Livros
          </Link>
          <span>/</span>
          <span className="text-gray-900">{book.title}</span>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Sidebar - Cover */}
          <div className="md:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Cover */}
              <div className="relative h-96 w-full overflow-hidden rounded-lg bg-gray-200 shadow-lg">
                <Image
                  src={book.cover}
                  alt={book.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Quick Stats */}
              <div className="space-y-3 rounded-lg bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2">
                  <span className="text-2xl text-yellow-400">★</span>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{book.rating.toFixed(1)}</p>
                    <p className="text-xs text-gray-600">{book.reviewCount} avaliações</p>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-3">
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-900">{book.readCount.toLocaleString('pt-BR')}</span> leitura
                    {book.readCount !== 1 ? 's' : ''}
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-3">
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-900">{book.favoriteCount.toLocaleString('pt-BR')}</span> favorito
                    {book.favoriteCount !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2">
                <button className="w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700 transition-colors">
                  Ler Agora
                </button>
                <button className="w-full rounded-lg border border-gray-300 px-4 py-3 font-medium text-gray-900 hover:bg-gray-50 transition-colors">
                  ♡ Adicionar aos Favoritos
                </button>
                <button className="w-full rounded-lg border border-gray-300 px-4 py-3 font-medium text-gray-900 hover:bg-gray-50 transition-colors">
                  Compartilhar
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
            {/* Title Section */}
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{book.title}</h1>
              <p className="text-xl text-gray-600">por {book.author}</p>
            </div>

            {/* Metadata */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 rounded-lg bg-white p-4 shadow-sm">
              <div>
                <p className="text-xs text-gray-600">Categoria</p>
                <p className="font-semibold text-gray-900">{book.category}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Idade Recomendada</p>
                <p className="font-semibold text-gray-900">
                  {book.minAge}-{book.maxAge} anos
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Páginas</p>
                <p className="font-semibold text-gray-900">{book.pages}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Publicação</p>
                <p className="font-semibold text-gray-900">{book.publishedYear}</p>
              </div>
            </div>

            {/* Illustrator */}
            {book.illustrator && (
              <div className="rounded-lg bg-white p-6 shadow-sm">
                <p className="text-xs text-gray-600 mb-1">Ilustrador</p>
                <p className="text-lg font-semibold text-gray-900">{book.illustrator}</p>
              </div>
            )}

            {/* Synopsis */}
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-xl font-bold text-gray-900">Sinopse</h2>
              <p className="text-gray-700 leading-relaxed">{book.synopsis}</p>
            </div>

            {/* About Section */}
            <div className="rounded-lg bg-blue-50 p-6 border border-blue-200">
              <h2 className="mb-4 text-xl font-bold text-gray-900">Sobre Este Livro</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Este é um clássico da literatura infantil que tem encantado gerações de leitores. Com uma narrativa envolvente e ilustrações bellíssimas, o livro oferece uma experiência de leitura mágica.
                </p>
                <p>
                  Recomendado para crianças de {book.minAge} a {book.maxAge} anos, é perfeito para leitura em família ou sozinho.
                </p>
              </div>
            </div>

            {/* Related Books */}
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-xl font-bold text-gray-900">Livros Similares</h2>
              <p className="text-gray-600">Seção de livros relacionados (em desenvolvimento)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
