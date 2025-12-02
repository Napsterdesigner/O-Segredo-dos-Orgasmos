
export interface Ebook {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  coverUrl: string;
  author: string;
  pages: number;
  readUrl: string;
  downloadUrl: string;
}

export type ViewState = 'login' | 'dashboard' | 'ebook-detail';

export interface User {
  name: string;
  isAuthenticated: boolean;
}

export type Theme = 'light' | 'dark';
