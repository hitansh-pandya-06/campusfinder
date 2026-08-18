import React from 'react';
import { AlertCircle, HelpCircle, CheckCircle2, Layers } from 'lucide-react';
import { useItemStore } from '../../store/useItemStore';
import { ItemStatus } from '../../types/item';
import './StatusFilter.css';

export const StatusFilter: React.FC = () => {
  const { filters, setSelectedStatus, items } = useItemStore();

  const getStatusCount = (status: ItemStatus | 'All') => {
    if (status === 'All') return items.length;
    return items.filter(i => i.status === status).length;
  };

  return (
    <div className="status-filter-wrapper">
      <div className="status-segmented-control" role="tablist">
        {/* All */}
        <button
          className={`status-tab ${filters.selectedStatus === 'All' ? 'active' : ''}`}
          onClick={() => setSelectedStatus('All')}
          role="tab"
          aria-selected={filters.selectedStatus === 'All'}
        >
          <Layers size={14} />
          <span>All ({getStatusCount('All')})</span>
        </button>

        {/* Lost */}
        <button
          className={`status-tab tab-lost ${filters.selectedStatus === 'lost' ? 'active' : ''}`}
          onClick={() => setSelectedStatus('lost')}
          role="tab"
          aria-selected={filters.selectedStatus === 'lost'}
        >
          <AlertCircle size={14} className="status-dot-lost" />
          <span>Lost ({getStatusCount('lost')})</span>
        </button>

        {/* Found */}
        <button
          className={`status-tab tab-found ${filters.selectedStatus === 'found' ? 'active' : ''}`}
          onClick={() => setSelectedStatus('found')}
          role="tab"
          aria-selected={filters.selectedStatus === 'found'}
        >
          <HelpCircle size={14} className="status-dot-found" />
          <span>Found ({getStatusCount('found')})</span>
        </button>

        {/* Claimed */}
        <button
          className={`status-tab tab-claimed ${filters.selectedStatus === 'claimed' ? 'active' : ''}`}
          onClick={() => setSelectedStatus('claimed')}
          role="tab"
          aria-selected={filters.selectedStatus === 'claimed'}
        >
          <CheckCircle2 size={14} className="status-dot-claimed" />
          <span>Claimed ({getStatusCount('claimed')})</span>
        </button>
      </div>
    </div>
  );
};
