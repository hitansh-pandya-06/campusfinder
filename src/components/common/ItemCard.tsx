import React from 'react';
import { MapPin, Calendar, Bookmark, Eye, Gift, CheckCircle2, User } from 'lucide-react';
import { LostFoundItem } from '../../types/item';
import { useItemStore } from '../../store/useItemStore';
import { CATEGORIES } from '../../constants/categories';
import { formatDistanceToNow, parseISO } from 'date-fns';
import './ItemCard.css';

interface ItemCardProps {
  item: LostFoundItem;
  onClick: () => void;
}

export const ItemCard: React.FC<ItemCardProps> = ({ item, onClick }) => {
  const { toggleBookmark } = useItemStore();

  const categoryMeta = CATEGORIES.find(c => c.id === item.category);

  // Time ago calculation
  const getTimeAgo = (dateStr: string) => {
    try {
      const date = parseISO(dateStr);
      return formatDistanceToNow(date, { addSuffix: true });
    } catch {
      return dateStr;
    }
  };

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleBookmark(item.id);
  };

  return (
    <article 
      className={`item-card ${item.status === 'claimed' ? 'item-claimed-card' : ''}`}
      onClick={onClick}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${item.title}`}
    >
      {/* Thumbnail Image Container */}
      <div className="item-thumbnail-wrapper">
        <img 
          src={item.imageUrl} 
          alt={item.title}
          className="item-thumbnail-img"
          loading="lazy"
          onError={(e) => {
            // Fallback image
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80';
          }}
        />

        {/* Status Pill Badge */}
        <div className={`status-pill status-${item.status} item-status-badge`}>
          {item.status === 'lost' && 'LOST'}
          {item.status === 'found' && 'FOUND'}
          {item.status === 'claimed' && 'CLAIMED'}
        </div>

        {/* Bookmark Button */}
        <button 
          className={`item-bookmark-btn ${item.isBookmarked ? 'bookmarked' : ''}`}
          onClick={handleBookmarkClick}
          aria-label={item.isBookmarked ? 'Remove from saved' : 'Save item'}
          title={item.isBookmarked ? 'Saved' : 'Save item'}
        >
          <Bookmark size={16} fill={item.isBookmarked ? '#F59E0B' : 'none'} />
        </button>

        {/* Reward Pill if available */}
        {item.reward && (
          <div className="item-reward-badge">
            <Gift size={12} />
            <span>{item.reward}</span>
          </div>
        )}
      </div>

      {/* Item Body Content */}
      <div className="item-card-body">
        {/* Category & Date Row */}
        <div className="item-meta-header">
          <span 
            className="item-category-tag"
            style={{ color: categoryMeta?.color || '#4F46E5', backgroundColor: categoryMeta?.bgColor || 'rgba(79, 70, 229, 0.1)' }}
          >
            {item.category}
          </span>
          <div className="item-date-text">
            <Calendar size={12} />
            <span>{getTimeAgo(item.date)}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="item-card-title">{item.title}</h3>

        {/* Description Snippet */}
        <p className="item-card-desc">{item.description}</p>

        {/* Location Pin */}
        <div className="item-location-row">
          <MapPin size={14} className="location-pin-icon" />
          <span className="location-text">{item.location}</span>
        </div>

        {/* Footer info: Reporter & Views */}
        <div className="item-card-footer">
          <div className="item-reporter-info">
            <User size={13} />
            <span>{item.contact.name}</span>
          </div>
          
          <div className="item-views-counter">
            <Eye size={13} />
            <span>{item.viewsCount || 1} views</span>
          </div>
        </div>
      </div>
    </article>
  );
};
