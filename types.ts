
export interface Course {
  id: string;
  tag: string;
  title: string;
  description: string;
  meta: string;
  price: string;
  progress?: number;
  completed?: boolean;
  videoUrl?: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  title: string;
}

export interface User {
  email: string;
  name: string;
}
