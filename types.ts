import React from 'react';

export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  tags: string[];
}

export interface Skill {
  title: string;
  description: string;
  icon: React.ReactNode;
  highlight?: boolean;
}

export interface Testimonial {
  id: number;
  text: string;
  author: string;
  role: string;
  image: string;
}