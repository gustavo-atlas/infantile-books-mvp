'use client';

import { useEffect, useState, useMemo } from 'react';
import { Book } from '@/types';
import { fetchBooks, fetchTopBooks, fetchBookById } from '@/data/books';

/**
 * Hook para gerenciar lista de livros com search, filter e sort
 * Encapsula toda a lógica de negócio
 */
export function useBooksList() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'date' | 'popularity' | 'rating'>('date');

  // Fetch books
  useEffect(() => {
    const loadBooks = async () => {
      try {
        setLoading(true);
        const data = await fetchBooks();
        setBooks(data);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to load books'));
      } finally {
        setLoading(false);
      }
    };

    loadBooks();
  }, []);

  // Filter and search
  const filteredBooks = useMemo(() => {
    return books.filter(book => {
      const matchesSearch =
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = !selectedCategory || book.category === selectedCategory;

      const matchesAge = !selectedAgeGroup || isInAgeGroup(book, selectedAgeGroup);

      return matchesSearch && matchesCategory && matchesAge;
    });
  }, [books, searchQuery, selectedCategory, selectedAgeGroup]);

  // Sort
  const sortedBooks = useMemo(() => {
    const sorted = [...filteredBooks];
    switch (sortBy) {
      case 'popularity':
        return sorted.sort((a, b) => b.readCount - a.readCount);
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      case 'date':
      default:
        return sorted.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    }
  }, [filteredBooks, sortBy]);

  const categories = useMemo(
    () => Array.from(new Set(books.map(b => b.category))),
    [books]
  );

  return {
    books: sortedBooks,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedAgeGroup,
    setSelectedAgeGroup,
    sortBy,
    setSortBy,
    categories,
    totalCount: sortedBooks.length,
  };
}

/**
 * Hook para buscar um livro específico
 */
export function useBook(id: string) {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const loadBook = async () => {
      try {
        setLoading(true);
        const data = await fetchBookById(id);
        setBook(data);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to load book'));
      } finally {
        setLoading(false);
      }
    };

    loadBook();
  }, [id]);

  return { book, loading, error };
}

/**
 * Hook para livros mais populares
 */
export function useTopBooks(limit: number = 5) {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTopBooks = async () => {
      try {
        const data = await fetchTopBooks(limit);
        setBooks(data);
      } finally {
        setLoading(false);
      }
    };

    loadTopBooks();
  }, [limit]);

  return { books, loading };
}

// Helpers
function isInAgeGroup(book: Book, ageGroup: string): boolean {
  const groups: Record<string, [number, number]> = {
    '3-5': [3, 5],
    '6-8': [6, 8],
    '9-12': [9, 12],
    '13+': [13, 100],
  };

  const [min, max] = groups[ageGroup] || [0, 100];
  return book.minAge <= max && book.maxAge >= min;
}
