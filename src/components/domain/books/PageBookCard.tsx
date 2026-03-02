import { Book } from '@/types';
import Image from 'next/image';

interface PageBookCardProps {
  book: Book;
  variant?: 'table' | 'card';
}

/**
 * Domain component que renderiza um livro
 * Usada dentro de ListPage cards
 */
export function PageBookCard({ book, variant = 'card' }: PageBookCardProps) {
  if (variant === 'table') {
    return (
      <tr className="border-t border-gray-200 hover:bg-gray-50">
        <td className="px-4 py-3 text-sm font-medium text-gray-900">{book.title}</td>
        <td className="px-4 py-3 text-sm text-gray-700">{book.author}</td>
        <td className="px-4 py-3 text-sm text-gray-700">{book.category}</td>
        <td className="px-4 py-3 text-sm text-gray-700">{book.minAge}-{book.maxAge} anos</td>
        <td className="px-4 py-3">
          <div className="flex items-center gap-1">
            <span className="text-yellow-400">★</span>
            <span className="text-sm font-medium text-gray-900">{book.rating.toFixed(1)}</span>
          </div>
        </td>
        <td className="px-4 py-3 text-sm text-gray-700 text-right">{book.readCount.toLocaleString('pt-BR')}</td>
      </tr>
    );
  }

  // Card variant (default)
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4 hover:shadow-lg transition-shadow">
      {/* Cover */}
      <div className="relative h-48 w-full overflow-hidden rounded-md bg-gray-100">
        <Image
          src={book.cover}
          alt={book.title}
          fill
          className="object-cover"
          loading="lazy"
        />
      </div>

      {/* Title */}
      <h3 className="line-clamp-2 text-sm font-semibold text-gray-900">{book.title}</h3>

      {/* Author */}
      <p className="text-xs text-gray-600">{book.author}</p>

      {/* Badge */}
      <div className="flex flex-wrap gap-1">
        <span className="inline-block rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700">
          {book.minAge}-{book.maxAge} anos
        </span>
        <span className="inline-block rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
          {book.category}
        </span>
      </div>

      {/* Rating */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <span className="text-lg text-yellow-400">★</span>
          <span className="text-sm font-semibold text-gray-900">{book.rating.toFixed(1)}</span>
          <span className="text-xs text-gray-600">({book.reviewCount})</span>
        </div>
        <span className="text-xs text-gray-600">{book.readCount.toLocaleString()} reads</span>
      </div>
    </div>
  );
}
