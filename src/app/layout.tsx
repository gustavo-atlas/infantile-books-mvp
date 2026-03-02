import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Infantile Books - Plataforma de Livros Infantis',
  description: 'Descubra histórias mágicas para crianças de todas as idades',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-gray-50">
        {/* Navigation */}
        <nav className="bg-white shadow-sm sticky top-0 z-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Logo */}
              <Link href="/" className="flex items-center gap-3 group">
                <span className="text-2xl">📚</span>
                <span className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  Infantile Books
                </span>
              </Link>

              {/* Links */}
              <div className="hidden md:flex items-center gap-8">
                <Link
                  href="/books"
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                >
                  Catálogo
                </Link>
                <Link
                  href="/admin/dashboard"
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                >
                  Admin
                </Link>
              </div>

              {/* Mobile Menu Button */}
              <button className="md:hidden text-gray-700 hover:text-blue-600">
                <span className="text-2xl">☰</span>
              </button>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="border-t border-gray-200 bg-white py-8 mt-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center">
              <p className="text-gray-600">© 2024 Infantile Books - Todos os direitos reservados</p>
              <div className="flex gap-6">
                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Privacidade
                </a>
                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Termos
                </a>
                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Contato
                </a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
