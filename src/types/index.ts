export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  problem?: string;
  solution?: string;
  technicalHighlight?: string;
  imageUrl: string;
  videoUrl?: string;
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
  downloadUrl?: string;
}

export interface AdminSession {
  isAuthenticated: boolean;
}
