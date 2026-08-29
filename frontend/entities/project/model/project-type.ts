export interface ProjectListRes {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  content: string;
  thumbnail: string | null;
  people: string | null;
  tag: string[] | null;
  startedAt: string;
  endedAt: string;
  createdAt: string;
  updatedAt: string;
}
