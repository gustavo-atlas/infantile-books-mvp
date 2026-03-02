// Domain types
export interface Book {
  id: string;
  title: string;
  author: string;
  cover: string;
  synopsis: string;
  category: string;
  minAge: number;
  maxAge: number;
  pages: number;
  publishedYear: number;
  illustrator?: string;
  rating: number;
  reviewCount: number;
  favoriteCount: number;
  readCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Review {
  id: string;
  bookId: string;
  userId: string;
  userName: string;
  rating: number;
  text: string;
  createdAt: Date;
}

export interface BookStats {
  totalBooks: number;
  totalUsers: number;
  totalReads: number;
  totalFavorites: number;
}

// FieldConfig type for ListPage
export interface FieldConfig<T = Book> {
  key: keyof T;
  label: string;
  valueType: 'text' | 'badge' | 'date' | 'number' | 'rating';
  valueEnum?: Record<string, { label: string; color: string }>;
  searchable?: boolean;
  filterable?: boolean;
  cardSlot?: 'title' | 'badge' | 'meta' | 'description';
  tableConfig?: {
    sortable?: boolean;
    hiddenOnMobile?: boolean;
  };
}

// UnifiedActionConfig type for ListPage
export interface UnifiedActionConfig<T = Book> {
  label: string;
  icon: string;
  href?: (item: T) => string;
  onClick?: (item: T) => void;
  mutation?: (item: T) => Promise<void>;
  variant?: 'default' | 'destructive' | 'secondary';
  confirm?: {
    title: string;
    description: string;
    variant: 'destructive' | 'default';
  };
}
