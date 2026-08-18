import React from 'react';
import { Search, X, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { useItemStore } from '../../store/useItemStore';
import { SortOption } from '../../types/item';
import './SearchBar.css';

export const SearchBar: React.FC = () => {
  const { filters, setSearchQuery, setSortBy } = useItemStore();

  const handleClear = () => {
    setSearchQuery('');
  };

  const handleSortToggle = () => {
    const nextSort: SortOption = filters.sortBy === 'newest' ? 'oldest' : 'newest';
    setSortBy(nextSort);
  };

  return (
    <div className="search-bar-wrapper">
      <div className="search-input-container">
        <Search size={18} className="search-icon-leading" />
        <input
          type="text"
          value={filters.searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search items, locations, keywords..."
          className="search-input"
          aria-label="Search lost and found items"
        />
        {filters.searchQuery.length > 0 && (
          <button onClick={handleClear} className="search-clear-btn" aria-label="Clear search">
            <X size={15} />
          </button>
        )}
      </div>

      <button 
        className={`sort-toggle-btn ${filters.sortBy === 'oldest' ? 'active' : ''}`}
        onClick={handleSortToggle}
        title={`Sorted by: ${filters.sortBy === 'newest' ? 'Newest First' : 'Oldest First'}`}
        aria-label="Toggle sort order"
      >
        <ArrowUpDown size={16} />
        <span className="sort-btn-label">{filters.sortBy === 'newest' ? 'Newest' : 'Oldest'}</span>
      </button>
    </div>
  );
};
