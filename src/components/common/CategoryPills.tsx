import React from 'react';
import { Laptop, FileText, Watch, BookOpen, Box, Grid } from 'lucide-react';
import { CATEGORIES } from '../../constants/categories';
import { useItemStore } from '../../store/useItemStore';
import { ItemCategory } from '../../types/item';
import './CategoryPills.css';

const ICON_MAP: Record<string, React.ElementType> = {
  Laptop,
  FileText,
  Watch,
  BookOpen,
  Box,
};

export const CategoryPills: React.FC = () => {
  const { items, filters, setSelectedCategory } = useItemStore();

  // Compute category count dynamically
  const getCategoryCount = (category: ItemCategory | 'All') => {
    if (category === 'All') return items.length;
    return items.filter(i => i.category === category).length;
  };

  return (
    <div className="category-pills-container">
      {/* All Option */}
      <button
        className={`category-chip ${filters.selectedCategory === 'All' ? 'active' : ''}`}
        onClick={() => setSelectedCategory('All')}
        aria-pressed={filters.selectedCategory === 'All'}
      >
        <Grid size={15} className="category-chip-icon" />
        <span className="category-chip-name">All Items</span>
        <span className="category-chip-count">{getCategoryCount('All')}</span>
      </button>

      {/* Dynamic Categories */}
      {CATEGORIES.map((cat) => {
        const IconComponent = ICON_MAP[cat.iconName] || Box;
        const isSelected = filters.selectedCategory === cat.id;
        const count = getCategoryCount(cat.id);

        return (
          <button
            key={cat.id}
            className={`category-chip ${isSelected ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat.id)}
            style={{
              ['--cat-accent' as any]: cat.color,
              ['--cat-bg' as any]: cat.bgColor,
            }}
            aria-pressed={isSelected}
          >
            <IconComponent size={15} className="category-chip-icon" />
            <span className="category-chip-name">{cat.name}</span>
            <span className="category-chip-count">{count}</span>
          </button>
        );
      })}
    </div>
  );
};
