export interface Movie {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  category: string;
  year: number;
  duration: string;
  rating: string;
  featured: boolean;
  views: number;
  likes: number;
  createdAt: string;
  country?: string;
  language?: string;
}

export interface WatchHistoryItem {
  movieId: string;
  watchedAt: string;
  progress: number; // in seconds
  duration: number; // in seconds
}

export interface Comment {
  id: string;
  movieId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  text: string;
  createdAt: string;
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  isAdmin?: boolean;
}
