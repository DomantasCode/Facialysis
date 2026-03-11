export interface Testimonial {
  id: number;
  name: string;
  age: number;
  role: string;
  content: string;
  rating: number;
  image: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface FAQItem {
  question: string;
  answer: string;
}
