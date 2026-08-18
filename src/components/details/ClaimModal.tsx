import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, AlertCircle } from 'lucide-react';
import { LostFoundItem } from '../../types/item';
import { useItemStore } from '../../store/useItemStore';
import './ClaimModal.css';

interface ClaimModalProps {
  item: LostFoundItem;
  isOpen: boolean;
  onClose: () => void;
}

export const ClaimModal: React.FC<ClaimModalProps> = ({ item, isOpen, onClose }) => {
  const { markAsClaimed } = useItemStore();
  const [claimNote, setClaimNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await markAsClaimed(item.id, claimNote);
    setIsSubmitting(false);
    onClose();
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="claim-modal-title">
      <div className="modal-backdrop" onClick={onClose} />

      <div className="modal-sheet-card claim-modal-card">
        <div className="modal-sheet-header">
          <div className="modal-sheet-title-group">
            <h3 id="claim-modal-title" className="modal-sheet-title flex-title">
              <CheckCircle2 size={20} className="text-emerald-500" />
              <span>Mark as Claimed & Resolved</span>
            </h3>
            <p className="modal-sheet-subtitle">
              Confirm that this item has been returned to its rightful owner.
            </p>
          </div>
          <button className="modal-close-icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        {/* Item Recap Box */}
        <div className="claim-item-recap">
          <img src={item.imageUrl} alt={item.title} className="claim-recap-img" />
          <div className="claim-recap-info">
            <span className="claim-recap-cat">{item.category}</span>
            <h4 className="claim-recap-title">{item.title}</h4>
            <span className="claim-recap-loc">{item.location}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="claim-form">
          <div className="form-group">
            <label className="form-label" htmlFor="claim-note-input">
              <span>Resolution / Verification Note (Optional)</span>
            </label>
            <textarea
              id="claim-note-input"
              rows={3}
              value={claimNote}
              onChange={(e) => setClaimNote(e.target.value)}
              placeholder="e.g. Verified student ID and handed over at the Library 2nd floor desk."
              className="form-input-control"
            />
          </div>

          <div className="claim-warning-box">
            <AlertCircle size={16} className="warning-icon" />
            <span>This will change the item status to <strong>CLAIMED</strong> across all campus feeds and archive this report.</span>
          </div>

          <div className="claim-modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              <span>Cancel</span>
            </button>
            <button type="submit" className="btn-primary btn-confirm-claim" disabled={isSubmitting}>
              <CheckCircle2 size={16} />
              <span>{isSubmitting ? 'Resolving...' : 'Confirm Claimed'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
