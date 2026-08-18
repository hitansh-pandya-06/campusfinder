import React, { useMemo, useState } from 'react';
import { useItemStore } from '../store/useItemStore';
import { Header } from '../components/common/Header';
import { SearchBar } from '../components/common/SearchBar';
import { CategoryPills } from '../components/common/CategoryPills';
import { StatusFilter } from '../components/common/StatusFilter';
import { ItemCard } from '../components/common/ItemCard';
import { EmptyState } from '../components/common/EmptyState';
import { RefreshCw, Sparkles, Plus, AlertCircle } from 'lucide-react';
import './HomeScreen.css';

export const HomeScreen: React.FC = () => {
  const { items, filters, setSelectedItem, setActiveTab, loadData, isLoading } = useItemStore();
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Pull-to-refresh simulation
  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadData();
    setTimeout(() => setIsRefreshing(false), 500);
  };

  // Filter and sort items dynamically
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // 1. Search Query (matches title, description, location, category)
      if (filters.searchQuery.trim()) {
        const q = filters.searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        const matchesLoc = item.location.toLowerCase().includes(q);
        const matchesCat = item.category.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc && !matchesLoc && !matchesCat) {
          return false;
        }
      }

      // 2. Category Filter
      if (filters.selectedCategory !== 'All' && item.category !== filters.selectedCategory) {
        return false;
      }

      // 3. Status Filter
      if (filters.selectedStatus !== 'All' && item.status !== filters.selectedStatus) {
        return false;
      }

      // 4. Bookmarks Only
      if (filters.onlyBookmarked && !item.isBookmarked) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      // Sort Order
      if (filters.sortBy === 'newest') {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      } else if (filters.sortBy === 'oldest') {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      } else if (filters.sortBy === 'views') {
        return (b.viewsCount || 0) - (a.viewsCount || 0);
      }
      return 0;
    });
  }, [items, filters]);

  const activeLostCount = items.filter(i => i.status === 'lost').length;
  const activeFoundCount = items.filter(i => i.status === 'found').length;

  return (
    <div className="home-screen-wrapper">
      <Header title="CampusFind" subtitle="Real-Time Campus Feed" />

      {/* Campus Status Banner */}
      <div className="campus-stats-banner">
        <div className="banner-pill banner-lost" onClick={() => useItemStore.getState().setSelectedStatus('lost')}>
          <span className="banner-count">{activeLostCount}</span>
          <span className="banner-label">Active Lost Items</span>
        </div>
        <div className="banner-divider" />
        <div className="banner-pill banner-found" onClick={() => useItemStore.getState().setSelectedStatus('found')}>
          <span className="banner-count">{activeFoundCount}</span>
          <span className="banner-label">Items Waiting for Owner</span>
        </div>
      </div>

      {/* Search Bar */}
      <SearchBar />

      {/* Category Pills */}
      <CategoryPills />

      {/* Status Segmented Control */}
      <StatusFilter />

      {/* Feed Results Header */}
      <div className="feed-results-header">
        <span className="results-count-text">
          Showing <strong>{filteredItems.length}</strong> {filteredItems.length === 1 ? 'item' : 'items'}
        </span>

        <button 
          className={`feed-refresh-btn ${isRefreshing ? 'spinning' : ''}`}
          onClick={handleRefresh}
          title="Refresh Feed"
          aria-label="Refresh items feed"
        >
          <RefreshCw size={14} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Items List Grid / Empty State */}
      <div className="items-list-container">
        {filteredItems.length > 0 ? (
          <div className="items-grid">
            {filteredItems.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onClick={() => setSelectedItem(item)}
              />
            ))}
          </div>
        ) : (
          <EmptyState type="search" />
        )}
      </div>

      {/* Floating Quick Report Action Button */}
      <div className="quick-report-fab-wrapper">
        <button 
          className="quick-report-fab"
          onClick={() => setActiveTab('report')}
          aria-label="Report an item"
        >
          <Plus size={20} />
          <span>Report Item</span>
        </button>
      </div>
    </div>
  );
};
