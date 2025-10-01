// src/lib/types.ts

// Service type
export type Service = {
  id: string;
  title: string;
  description: string;
  price: string;
};

// Product type
export type Product = {
  id: string;
  title: string;
  description: string;
  price: string;
  image?: string;
};

// Team Member type
export type TeamMember = {
  id: string;
  name: string;
  role: string;
};

// Event type
export type Event = {
  id: string;
  title: string;
  date: string;
  description: string;
};

// Review type
export type Review = {
  id: string;
  name: string;
  text: string;
};

// Blog type
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
};

// FAQ type
export type FAQ = {
  q: string;
  a: string;
};
