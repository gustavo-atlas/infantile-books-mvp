import { Book, BookStats, Review } from '@/types';

// Mock data - em produção viriam do Supabase
export const mockBooks: Book[] = [
  {
    id: '1',
    title: 'O Pequeno Príncipe',
    author: 'Antoine de Saint-Exupéry',
    cover: 'https://via.placeholder.com/300x400?text=Pequeno+Príncipe',
    synopsis: 'Uma história poética sobre um jovem príncipe que viaja por diversos planetas em busca de compreensão e amor.',
    category: 'Ficção Clássica',
    minAge: 6,
    maxAge: 12,
    pages: 96,
    publishedYear: 1943,
    illustrator: 'Antoine de Saint-Exupéry',
    rating: 4.8,
    reviewCount: 1245,
    favoriteCount: 3421,
    readCount: 15642,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-02-20'),
  },
  {
    id: '2',
    title: 'Alice no País das Maravilhas',
    author: 'Lewis Carroll',
    cover: 'https://via.placeholder.com/300x400?text=Alice',
    synopsis: 'As aventuras imaginativas de Alice em um mundo fantástico e cheio de personagens excêntricos.',
    category: 'Aventura',
    minAge: 7,
    maxAge: 14,
    pages: 192,
    publishedYear: 1865,
    illustrator: 'John Tenniel',
    rating: 4.6,
    reviewCount: 892,
    favoriteCount: 2156,
    readCount: 10234,
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-02-15'),
  },
  {
    id: '3',
    title: 'A Menina que Roubava Livros',
    author: 'Markus Zusak',
    cover: 'https://via.placeholder.com/300x400?text=Menina+Livros',
    synopsis: 'Durante a Segunda Guerra Mundial, uma menina descobre o poder dos livros e da leitura para resistir à escuridão.',
    category: 'Drama',
    minAge: 10,
    maxAge: 16,
    pages: 552,
    publishedYear: 2005,
    illustrator: 'Ilustração de capa',
    rating: 4.7,
    reviewCount: 2341,
    favoriteCount: 5123,
    readCount: 22456,
    createdAt: new Date('2024-01-25'),
    updatedAt: new Date('2024-02-18'),
  },
  {
    id: '4',
    title: 'Harry Potter e a Pedra Filosofal',
    author: 'J.K. Rowling',
    cover: 'https://via.placeholder.com/300x400?text=Harry+Potter',
    synopsis: 'Um jovem descobre que é um bruxo e frequenta Hogwarts, uma escola de magia.',
    category: 'Fantasia',
    minAge: 8,
    maxAge: 18,
    pages: 309,
    publishedYear: 1997,
    illustrator: 'Mary GrandPré',
    rating: 4.9,
    reviewCount: 4567,
    favoriteCount: 9234,
    readCount: 45678,
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-21'),
  },
  {
    id: '5',
    title: 'Charlotte\\'s Web',
    author: 'E.B. White',
    cover: 'https://via.placeholder.com/300x400?text=Charlotte',
    synopsis: 'A amizade entre uma pequena minhoca e uma aranha que tece palavras para salvá-lo.',
    category: 'Fábula',
    minAge: 5,
    maxAge: 10,
    pages: 184,
    publishedYear: 1952,
    illustrator: 'Garth Williams',
    rating: 4.7,
    reviewCount: 1567,
    favoriteCount: 4321,
    readCount: 18765,
    createdAt: new Date('2024-02-05'),
    updatedAt: new Date('2024-02-19'),
  },
];

// Queries
export async function fetchBooks(): Promise<Book[]> {
  // Simula delay de rede
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockBooks;
}

export async function fetchBookById(id: string): Promise<Book | null> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return mockBooks.find(book => book.id === id) || null;
}

export async function fetchBookStats(): Promise<BookStats> {
  await new Promise(resolve => setTimeout(resolve, 400));
  return {
    totalBooks: mockBooks.length,
    totalUsers: 1245,
    totalReads: mockBooks.reduce((acc, book) => acc + book.readCount, 0),
    totalFavorites: mockBooks.reduce((acc, book) => acc + book.favoriteCount, 0),
  };
}

export async function fetchTopBooks(limit: number = 5): Promise<Book[]> {
  await new Promise(resolve => setTimeout(resolve, 250));
  return [...mockBooks].sort((a, b) => b.readCount - a.readCount).slice(0, limit);
}

// Mutations
export async function updateBook(id: string, updates: Partial<Book>): Promise<Book> {
  await new Promise(resolve => setTimeout(resolve, 300));
  const book = mockBooks.find(b => b.id === id);
  if (!book) throw new Error('Book not found');
  Object.assign(book, updates, { updatedAt: new Date() });
  return book;
}

export async function createBook(data: Omit<Book, 'id' | 'createdAt' | 'updatedAt'>): Promise<Book> {
  await new Promise(resolve => setTimeout(resolve, 300));
  const newBook: Book = {
    ...data,
    id: String(Math.max(...mockBooks.map(b => parseInt(b.id))) + 1),
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  mockBooks.push(newBook);
  return newBook;
}

export async function deleteBook(id: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 300));
  const index = mockBooks.findIndex(b => b.id === id);
  if (index === -1) throw new Error('Book not found');
  mockBooks.splice(index, 1);
}

// Reviews
export const mockReviews: Review[] = [
  {
    id: '1',
    bookId: '1',
    userId: 'user1',
    userName: 'Maria Silva',
    rating: 5,
    text: 'Um clássico intemporal! Absolutamente encantador.',
    createdAt: new Date('2024-02-10'),
  },
  {
    id: '2',
    bookId: '1',
    userId: 'user2',
    userName: 'João Santos',
    rating: 4,
    text: 'Muito bom, mas um pouco longo para crianças menores.',
    createdAt: new Date('2024-02-08'),
  },
];

export async function fetchReviewsForBook(bookId: string): Promise<Review[]> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return mockReviews.filter(r => r.bookId === bookId);
}
