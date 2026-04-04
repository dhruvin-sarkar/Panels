export type Role = 'USER' | 'MODERATOR' | 'ADMIN';

export type ReadingStatus =
  | 'READING'
  | 'COMPLETED'
  | 'ON_HOLD'
  | 'DROPPED'
  | 'PLAN_TO_READ';

export type SeriesStatus = 'ONGOING' | 'COMPLETED' | 'HIATUS' | 'CANCELLED';

export type SeriesType = 'MANHWA' | 'MANHUA' | 'MANGA' | 'OEL';

export type ReactionType = 'HYPE' | 'SAD' | 'FUNNY' | 'SHOCKED';

export interface ApiResponse<T> {
  data: T;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface User {
  id: string;
  email: string;
  username: string;
  avatarUrl?: string;
  role: Role;
  isSubscriber: boolean;
}

export interface Series {
  id: string;
  slug: string;
  titleEn: string;
  coverUrl?: string;
  status: SeriesStatus;
  type: SeriesType;
  genres: string[];
  chapterCount: number;
}

export interface Chapter {
  id: string;
  seriesId: string;
  number: number;
  title?: string;
  pageCount: number;
  publishedAt: string;
}
