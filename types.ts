import { LucideIcon } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
}

export interface TechTool {
  name: string;
  category: string;
  description: string;
}

export interface Benefit {
  title: string;
  description: string;
  icon: LucideIcon;
}
