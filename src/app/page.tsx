import Link from 'next/link';
import { useTopBooks } from '@/hooks/domain/useBooks';
import { fetchTopBooks } from '@/data/books';

export default async function HomePage() {
  // Fetch top books server-side
  const topBooks = await fetchTopBooks(6);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Bem-vindo a Infantile Books 📚
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Descubra histórias mágicas, personagens encantadores e aventuras sem fim para crianças de todas as idades.
            </p>
            <Link
              href="/books"
              className="inline-block rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              Explorar Catálogo →
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Por que escolher Infantile Books?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="rounded-lg bg-white p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Curadoria Cuidadosa
              </h3>
              <p className="text-gray-600">
                Cada livro é selecionado pela qualidade, relevância e impacto educacional.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-lg bg-white p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Para Todas as Idades
              </h3>
              <p className="text-gray-600">
                Livros organizados por faixas etárias, do pré-escolar ao ensino fundamental.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-lg bg-white p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Avaliações Reais
              </h3>
              <p className="text-gray-600">
                Veja resenhas e notas de outras famílias que já leram os livros.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Top Books Section */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Livros Mais Lidos
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {topBooks.map((book) => (
              <Link
                key={book.id}
                href={`/books/${book.id}`}
                className="group rounded-lg bg-white overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="relative h-48 bg-gray-100 overflow-hidden">
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    loading="lazy"
                  />
                </div>

                <div className="p-6">
                  <h3 className="line-clamp-2 font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-1">
                    {book.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">{book.author}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400">★</span>
                      <span className="text-sm font-semibold text-gray-900">
                        {book.rating.toFixed(1)}
                      </span>
                    </div>
                    <span className="text-xs text-gray-600">
                      {book.readCount.toLocaleString('pt-BR')} reads
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/books"
              className="inline-block rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              Ver Todos os Livros →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Pronto para uma aventura de leitura?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Explore nossa coleção de mais de 100 clássicos e novidades para todas as idades.
          </p>
          <Link
            href="/books"
            className="inline-block rounded-lg bg-white px-8 py-3 font-semibold text-blue-600 hover:bg-gray-100 transition-colors"
          >
            Começar Agora
          </Link>
        </div>
      </section>
    </div>
  );
}
