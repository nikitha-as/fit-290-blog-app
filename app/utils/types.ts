import { BlogPageBlock } from "@/app/components/blogDetails";

export interface BlogProps {
  id: number;
  documentId: string;
  title: string;
  timeToRead: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  author: {
    id: number;
    name: string;
    bio: string;
    avatar: {
      id: number;
      alternativeText: string;
      name: string;
      url: string;
    };
  };
  image: {
    id: number;
    documentId: string;
    alternativeText: string;
    name: string;
    url: string;
  };
  bannerImage: {
    id: number;
    documentId: string;
    alternativeText: string;
    name: string;
    url: string;
  };
}

export interface BlogType {
  id: number;
  documentId: string;
  title: string;
  timeToRead: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  author: {
    id: number;
    name: string;
    bio: string;
    avatar: {
      id: number;
      alternativeText: string;
      name: string;
      url: string;
    };
  };
  image: {
    id: number;
    alternativeText: string;
    name: string;
    url: string;
  };
  bannerImage: {
    id: number;
    documentId: string;
    alternativeText: string;
    name: string;
    url: string;
  };
  blogDetails: BlogPageBlock[];
}

export interface HeadingProps {
  text: string;
  level: number;
}
