import React, { useState } from 'react';
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Bookmark, 
  Share2, 
  Phone, 
  MessageSquare, 
  Mail, 
  CheckCircle2, 
  ShieldCheck, 
  Eye, 
  Gift, 
  Building,
  User,
  AlertCircle
} from 'lucide-react';
import { LostFoundItem } from '../types/item';
import { useItemStore } from '../store/useItemStore';
import { CATEGORIES } from '../constants/categories';
import { ContactModal } from '../components/details/ContactModal';
import { ClaimModal } from '../components/details/ClaimModal';
import { formatDistanceToNow, parseISO } from 'date-fns';
import './ItemDetailScreen.css';

interface ItemDetailScreenProps {
  item: LostFoundItem;
  onBack: () => void;
}

export const ItemDetailScreen: React.FC<ItemDetailScreenProps> = ({ item, onBack }) => {
  const { toggleBookmark, showToast } = useItemStore();
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);

  const categoryMeta = CATEGORIES.find(c => c.id === item.category);

  const getTimeAgo = (dateStr: string) => {
    try {
      const date = parseISO(dateStr);
      return formatDistanceToNow(date, { addSuffix: true });
    } catch {
      return dateStr;
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `[CampusFind] ${item.title}`,
        text: `${item.status.toUpperCase()}: ${item.title} at ${item.location}. Check details on CampusFind.`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href);
      showToast('🔗 Link copied to clipboard!', 'info');
    }
  };

  return (
    <div className="item-detail-screen">
      {/* Top Floating Navigation Bar */}
      <div className="detail-top-nav">
        <button className="detail-nav-btn" onClick={onBack} aria-label="Back to feed">
          <ArrowLeft size={20} />
        </button>

        <div className="detail-top-actions">
          <button 
            className={`detail-nav-btn ${item.isBookmarked ? 'bookmarked' : ''}`}
            onClick={() => toggleBookmark(item.id)}
            aria-label={item.isBookmarked ? 'Remove bookmark' : 'Bookmark item'}
          >
            <Bookmark size={20} fill={item.isBookmarked ? '#F59E0B' : 'none'} />
          </button>

          <button className="detail-nav-btn" onClick={handleShare} aria-label="Share item report">
            <Share2 size={19} />
          </button>
        </div>
      </div>

      {/* Main Image Header */}
      <div className="detail-image-hero">
        <img 
          src={item.imageUrl} 
          alt={item.title} 
          className="detail-hero-img"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=800&q=80';
          }}
        />
        <div className="detail-hero-overlay" />

        {/* Status Pill Badge on Image */}
        <div className={`status-pill status-${item.status} detail-hero-status-pill`}>
          {item.status === 'lost' && '🔴 LOST ITEM'}
          {item.status === 'found' && '🔵 FOUND ITEM'}
          {item.status === 'claimed' && '🟢 CLAIMED & RESOLVED'}
        </div>
      </div>

      {/* Detail Content Body */}
      <div className="detail-body-container">
        {/* Category & Date */}
        <div className="detail-meta-row">
          <span 
            className="detail-category-badge"
            style={{ 
              color: categoryMeta?.color || '#4F46E5', 
              backgroundColor: categoryMeta?.bgColor || 'rgba(79, 70, 229, 0.1)' 
            }}
          >
            {item.category}
          </span>

          <div className="detail-date-badge">
            <Calendar size={13} />
            <span>Reported {getTimeAgo(item.date)} ({item.date})</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="detail-main-title">{item.title}</h1>

        {/* Reward Box if applicable */}
        {item.reward && (
          <div className="detail-reward-card">
            <Gift size={18} className="text-amber-500" />
            <div>
              <span className="reward-card-label">Finder's Reward / Bounty:</span>
              <strong className="reward-card-amount">{item.reward}</strong>
            </div>
          </div>
        )}

        {/* Claimed Banner if applicable */}
        {item.status === 'claimed' && (
          <div className="detail-claimed-banner">
            <CheckCircle2 size={20} className="text-emerald-500" />
            <div>
              <strong>Item Resolved & Claimed</strong>
              <p>{item.claimNote || 'Returned to rightful owner.'}</p>
            </div>
          </div>
        )}

        {/* Location Section */}
        <div className="detail-section-block">
          <h3 className="detail-section-heading">Campus Location</h3>
          <div className="detail-location-card">
            <div className="location-icon-bubble">
              <MapPin size={22} />
            </div>
            <div className="location-details-text">
              <strong>{item.location}</strong>
              {item.building && <span>Building: {item.building}</span>}
              {item.room && <span>Specific Area: {item.room}</span>}
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="detail-section-block">
          <h3 className="detail-section-heading">Description & Identifying Details</h3>
          <p className="detail-description-text">{item.description}</p>
        </div>

        {/* Reported By Person Card */}
        <div className="detail-section-block">
          <h3 className="detail-section-heading">Reported By</h3>
          <div className="detail-reporter-card">
            <div className="reporter-avatar">
              <User size={22} />
            </div>
            <div className="reporter-info">
              <div className="reporter-name-row">
                <strong>{item.contact.name}</strong>
                <span className="verified-chip">
                  <ShieldCheck size={13} />
                  <span>Verified</span>
                </span>
              </div>
              <div className="reporter-dept-text">
                {item.contact.department || 'University Student'}
                {item.contact.rollNumber && ` • ${item.contact.rollNumber}`}
              </div>
            </div>
          </div>
        </div>

        {/* Views counter */}
        <div className="detail-views-meta">
          <Eye size={14} />
          <span>Viewed {item.viewsCount || 1} times by campus members</span>
        </div>
      </div>

      {/* Fixed Bottom Action Dock */}
      <div className="detail-bottom-dock">
        {/* Contact Button */}
        <button 
          className="btn-primary detail-contact-btn"
          onClick={() => setIsContactModalOpen(true)}
        >
          <Phone size={17} />
          <span>Contact {item.status === 'found' ? 'Finder' : 'Owner'}</span>
        </button>

        {/* Mark as Claimed Button */}
        {item.status !== 'claimed' && (
          <button 
            className="btn-secondary detail-claim-btn"
            onClick={() => setIsClaimModalOpen(true)}
            title="Mark this item as recovered / claimed"
          >
            <CheckCircle2 size={17} className="text-emerald-500" />
            <span>Mark Claimed</span>
          </button>
        )}
      </div>

      {/* Modals */}
      <ContactModal
        item={item}
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />

      <ClaimModal
        item={item}
        isOpen={isClaimModalOpen}
        onClose={() => setIsClaimModalOpen(false)}
      />
    </div>
  );
};
