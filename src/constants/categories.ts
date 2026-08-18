import { ItemCategory } from '../types/item';

export interface CategoryMetadata {
  id: ItemCategory;
  name: string;
  iconName: string;
  color: string;
  bgColor: string;
  description: string;
}

export const CATEGORIES: CategoryMetadata[] = [
  {
    id: 'Electronics',
    name: 'Electronics',
    iconName: 'Laptop',
    color: '#3B82F6', // Blue
    bgColor: 'rgba(59, 130, 246, 0.12)',
    description: 'Laptops, phones, chargers, headphones, calculators, USB drives',
  },
  {
    id: 'Documents',
    name: 'Documents',
    iconName: 'FileText',
    color: '#8B5CF6', // Purple
    bgColor: 'rgba(139, 92, 246, 0.12)',
    description: 'Student ID cards, driver licenses, certificates, passports, notebooks',
  },
  {
    id: 'Accessories',
    name: 'Accessories',
    iconName: 'Watch',
    color: '#EC4899', // Pink
    bgColor: 'rgba(236, 72, 153, 0.12)',
    description: 'Watches, glasses, jewelry, bags, keys, water bottles, umbrellas',
  },
  {
    id: 'Books',
    name: 'Books',
    iconName: 'BookOpen',
    color: '#F59E0B', // Amber
    bgColor: 'rgba(245, 158, 11, 0.12)',
    description: 'Textbooks, library novels, research papers, assignment folders',
  },
  {
    id: 'Other',
    name: 'Other',
    iconName: 'Box',
    color: '#10B981', // Emerald
    bgColor: 'rgba(16, 185, 129, 0.12)',
    description: 'Sports equipment, clothing, musical instruments, miscellaneous',
  },
];
