export interface PostListRes {
  id: number;
  title: string;
  description: string;
  content: string;
  thumbnail: string;
  category: string | null;
  tags: string[];
  createdAt: string;
  updatedAt: string | null;
}
