import React from 'react';
import { SearchX, RotateCcw, PlusCircle, BookmarkCheck } from 'lucide-react';
import { useItemStore } from '../../store/useItemStore';
import './EmptyState.css';

interface EmptyStateProps {
  type?: 'search' | 'bookmarks' | 'my-reports';
}

export const EmptyState: React.FC<EmptyStateProps> = ({ type = 'search' }) => {
  const { resetFilters, setActiveTab } = useItemStore();

  if (type === 'bookmarks') {
    return (
      <div className="empty-state-container">
        <div className="empty-state-icon-bubble">
          <BookmarkCheck size={36} className="empty-icon text-amber-500" />
        </div>
        <h3 className="empty-state-title">No Saved Items Yet</h3>
        <p className="empty-state-desc">
          Tap the bookmark icon on any lost or found item card to keep track of it here.
        </p>
        <button 
          className="btn-primary empty-action-btn"
          onClick={() => setActiveTab('home')}
        >
          <span>Browse Campus Feed</span>
        </button>
      </div>
    );
  }

  if (type === 'my-reports') {
    return (
      <div className="empty-state-container">
        <div className="empty-state-icon-bubble">
          <PlusCircle size={36} className="empty-icon text-indigo-500" />
        </div>
        <h3 className="empty-state-title">No Reports Filed Yet</h3>
        <p className="empty-state-desc">
          Have you lost or found an item around campus? File a quick report to notify students across all departments.
        </p>
        <button 
          className="btn-primary empty-action-btn"
          onClick={() => setActiveTab('report')}
        >
          <PlusCircle size={16} />
          <span>Report Lost / Found Item</span>
        </button>
      </div>
    );
  }

  return (
    <div className="empty-state-container">
      <div className="empty-state-icon-bubble">
        <SearchX size={36} className="empty-icon" />
      </div>
      <h3 className="empty-state-title">No Matching Items Found</h3>
      <p className="empty-state-desc">
        We couldn't find any items matching your current search query and filters. Try adjusting your keywords or clearing filters.
      </p>
      <div className="empty-actions-row">
        <button className="btn-secondary" onClick={resetFilters}>
          <RotateCcw size={15} />
          <span>Reset Filters</span>
        </button>
        <button className="btn-primary" onClick={() => setActiveTab('report')}>
          <PlusCircle size={15} />
          <span>Report This Item</span>
        </button>
      </div>
    </div>
  );
};
