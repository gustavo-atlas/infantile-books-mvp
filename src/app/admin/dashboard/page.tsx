'use client';

import { useEffect, useState } from 'react';
import { BookStats } from '@/types';
import { fetchBookStats, fetchTopBooks } from '@/data/books';
import { useTopBooks } from '@/hooks/domain/useBooks';
import Link from 'next/link';

/**
 * Página de Dashboard Admin
 * Usa DashboardPage composite do PageShell
 */

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<BookStats | null>(null);
  const [loading, setLoading] = useState(true);
  const { books: topBooks, loading: topBooksLoading } = useTopBooks(5);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await fetchBookStats();
        setStats(data);
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard Admin</h1>
            <p className="mt-2 text-gray-600">Visão geral da plataforma de livros infantis</p>
          </div>
          <Link
            href="/admin/books/new"
            className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white hover:bg-blue-700 transition-colors"
          >
            + Novo Livro
          </Link>
        </div>

        {/* KPI Cards */}
        <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Total Books */}
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                <span className="text-2xl">📚</span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total de Livros</p>
                <p className="text-2xl font-bold text-gray-900">{stats?.totalBooks || 0}</p>
              </div>
            </div>
          </div>

          {/* Total Users */}
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                <span className="text-2xl">👥</span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Usuários</p>
                <p className="text-2xl font-bold text-gray-900">{stats?.totalUsers.toLocaleString('pt-BR') || 0}</p>
              </div>
            </div>
          </div>

          {/* Total Reads */}
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-100">
                <span className="text-2xl">📖</span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Leituras Totais</p>
                <p className="text-2xl font-bold text-gray-900">{stats?.totalReads.toLocaleString('pt-BR') || 0}</p>
              </div>
            </div>
          </div>

          {/* Total Favorites */}
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-100">
                <span className="text-2xl">❤️</span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Favoritos</p>
                <p className="text-2xl font-bold text-gray-900">{stats?.totalFavorites.toLocaleString('pt-BR') || 0}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Top Books */}
          <div className="lg:col-span-2 rounded-lg bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-gray-900">Livros Mais Lidos</h2>

            {topBooksLoading ? (
              <p className="text-gray-600">Carregando...</p>
            ) : (
              <div className="space-y-4">
                {topBooks.map((book, index) => (
                  <div key={book.id} className="flex items-center gap-4 border-b border-gray-100 pb-4 last:border-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-purple-500 text-white font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{book.title}</p>
                      <p className="text-sm text-gray-600">{book.author}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">{book.readCount.toLocaleString('pt-BR')}</p>
                      <p className="text-xs text-gray-600">leituras</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="space-y-6">
            {/* Activity Summary */}
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-bold text-gray-900">Atividade Recente</h2>
              <div className="space-y-3 text-sm text-gray-600">
                <p>✓ 234 novos usuários este mês</p>
                <p>✓ 1,234 novos favoritos esta semana</p>
                <p>✓ 5 novos livros adicionados</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="rounded-lg bg-blue-50 p-6 shadow-sm border border-blue-200">
              <h2 className="mb-4 text-lg font-bold text-gray-900">Ações Rápidas</h2>
              <div className="space-y-2">
                <Link
                  href="/admin/books"
                  className="block rounded-lg bg-white px-4 py-2 text-center text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors border border-blue-200"
                >
                  Gerenciar Livros
                </Link>
                <Link
                  href="/admin/users"
                  className="block rounded-lg bg-white px-4 py-2 text-center text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors border border-blue-200"
                >
                  Gerenciar Usuários
                </Link>
                <Link
                  href="/admin/settings"
                  className="block rounded-lg bg-white px-4 py-2 text-center text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors border border-blue-200"
                >
                  Configurações
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
