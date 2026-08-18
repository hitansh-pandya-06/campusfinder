import React, { useState } from 'react';
import { useItemStore } from '../store/useItemStore';
import { Header } from '../components/common/Header';
import { ItemCard } from '../components/common/ItemCard';
import { EmptyState } from '../components/common/EmptyState';
import { FileText, Bookmark, Trash2, CheckCircle2, PlusCircle, AlertCircle } from 'lucide-react';
import './MyReportsScreen.css';

export const MyReportsScreen: React.FC = () => {
  const { items, setSelectedItem, setActiveTab, deleteItem, markAsClaimed } = useItemStore();
  const [activeSubTab, setActiveSubTab] = useState<'reported' | 'saved'>('reported');

  const myReportedItems = items.filter(i => i.isUserReported);
  const bookmarkedItems = items.filter(i => i.isBookmarked);

  const displayedItems = activeSubTab === 'reported' ? myReportedItems : bookmarkedItems;

  return (
    <div className="my-reports-screen">
      <Header title="My Activity" subtitle="Reports & Saved Items" />

      {/* Sub-Tabs Switcher */}
      <div className="activity-tabs-container">
        <div className="activity-tabs-switch" role="tablist">
          <button
            className={`activity-tab-btn ${activeSubTab === 'reported' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('reported')}
            role="tab"
            aria-selected={activeSubTab === 'reported'}
          >
            <FileText size={16} />
            <span>My Reports ({myReportedItems.length})</span>
          </button>

          <button
            className={`activity-tab-btn ${activeSubTab === 'saved' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('saved')}
            role="tab"
            aria-selected={activeSubTab === 'saved'}
          >
            <Bookmark size={16} />
            <span>Saved Items ({bookmarkedItems.length})</span>
          </button>
        </div>
      </div>

      {/* Content List */}
      <div className="activity-content-container">
        {displayedItems.length > 0 ? (
          <div className="activity-items-list">
            {displayedItems.map((item) => (
              <div key={item.id} className="activity-item-card-wrapper">
                <ItemCard
                  item={item}
                  onClick={() => setSelectedItem(item)}
                />

                {/* Report Management Actions for user-reported items */}
                {activeSubTab === 'reported' && (
                  <div className="my-report-manage-bar">
                    {item.status !== 'claimed' ? (
                      <button
                        className="report-action-pill pill-claim"
                        onClick={() => markAsClaimed(item.id, 'Marked resolved by author.')}
                        title="Mark item as resolved and returned"
                      >
                        <CheckCircle2 size={14} />
                        <span>Mark as Claimed</span>
                      </button>
                    ) : (
                      <span className="report-claimed-badge">
                        <CheckCircle2 size={13} />
                        <span>Claimed & Resolved</span>
                      </span>
                    )}

                    <button
                      className="report-action-pill pill-delete"
                      onClick={() => {
                        if (confirm(`Are you sure you want to delete "${item.title}"?`)) {
                          deleteItem(item.id);
                        }
                      }}
                      title="Delete this report"
                      aria-label="Delete report"
                    >
                      <Trash2 size={14} />
                      <span>Delete</span>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <EmptyState type={activeSubTab === 'reported' ? 'my-reports' : 'bookmarks'} />
        )}
      </div>
    </div>
  );
};
