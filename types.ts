import { ReactNode } from 'react';

export interface Venue {
  name: string;
  location: string;
  address: string;
  availability?: string;
  image: string;
  phone?: string;
  email?: string;
  description?: string;
  features?: string[];
  accessibility?: string;
  bookingUrl?: string;
  isSwimSchool: boolean;
  gallery?: string[];
}

export interface Partner {
  name: string;
  src: string; // Placeholder URL
}

export interface TrainingCourse {
  title: string;
  desc: string;
  icon: ReactNode;
  category: 'Aquatics' | 'Lifesaving' | 'Pool Plant' | 'First Aid';
}

export interface SwimLevel {
  name: string;
  sub: string;
  age: string;
  desc: string;
  img: string;
  border: string;
  cta: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface ServiceSlide {
  title: string;
  subtitle: string;
  img: string;
}