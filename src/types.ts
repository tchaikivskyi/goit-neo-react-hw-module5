export interface MovieType {
  id: number;
  title: string;
  poster_path: string | null;
  overview: string;
}

export interface CastType {
  cast_id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export interface ReviewType {
  id: string;
  author: string;
  content: string;
}
