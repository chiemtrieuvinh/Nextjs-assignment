export type PostFormat = "standard" | "audio" | "gallery" | "video";

export type Post = {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
  category: string;
  tags: string[];
  author: string;
  publishedAt: string;
  format: PostFormat;
  featured?: boolean;
  published: boolean;
};

export type PostInput = Pick<
  Post,
  "title" | "excerpt" | "category" | "author" | "format"
> &
  Partial<Pick<Post, "content" | "image" | "tags" | "featured" | "published">>;
