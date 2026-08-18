import React from 'react';
import { X, Phone, MessageSquare, Mail, User, Building, ShieldCheck, ExternalLink } from 'lucide-react';
import { LostFoundItem } from '../../types/item';
import './ContactModal.css';

interface ContactModalProps {
  item: LostFoundItem;
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ item, isOpen, onClose }) => {
  if (!isOpen) return null;

  const { contact } = item;

  // Clean phone string for tel: and wa.me
  const cleanPhone = contact.phone.replace(/[^0-9+]/g, '');
  const whatsappNumber = contact.whatsapp 
    ? contact.whatsapp.replace(/[^0-9]/g, '') 
    : cleanPhone.replace(/[^0-9]/g, '');

  const isFinder = item.status === 'found';

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
      <div className="modal-backdrop" onClick={onClose} />
      
      <div className="modal-sheet-card">
        {/* Header */}
        <div className="modal-sheet-header">
          <div className="modal-sheet-title-group">
            <h3 id="contact-modal-title" className="modal-sheet-title">
              Contact {isFinder ? 'Finder' : 'Owner'}
            </h3>
            <p className="modal-sheet-subtitle">
              Reach out to coordinate item verification and safe campus handover.
            </p>
          </div>
          <button className="modal-close-icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        {/* Contact Profile Card */}
        <div className="contact-person-card">
          <div className="contact-avatar-bubble">
            <User size={22} />
          </div>
          <div className="contact-person-details">
            <h4 className="contact-name">{contact.name}</h4>
            <div className="contact-meta-row">
              {contact.department && <span className="contact-dept">{contact.department}</span>}
              {contact.rollNumber && <span className="contact-roll">• {contact.rollNumber}</span>}
            </div>
          </div>
          <div className="verified-student-badge" title="Verified Campus Student">
            <ShieldCheck size={16} />
            <span>Verified</span>
          </div>
        </div>

        {/* Action Channels */}
        <div className="contact-actions-grid">
          {/* Direct Phone Call */}
          <a 
            href={`tel:${cleanPhone}`} 
            className="contact-action-btn btn-call"
            target="_blank" 
            rel="noopener noreferrer"
          >
            <div className="action-icon-circle bg-emerald-500/20 text-emerald-500">
              <Phone size={20} />
            </div>
            <div className="action-btn-text">
              <span className="action-title">Direct Phone Call</span>
              <span className="action-detail">{contact.phone}</span>
            </div>
            <ExternalLink size={16} className="action-arrow-icon" />
          </a>

          {/* WhatsApp Chat */}
          <a 
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hi ${contact.name}, I saw your ${item.status.toUpperCase()} report for "${item.title}" on CampusFind.`)}`}
            className="contact-action-btn btn-whatsapp"
            target="_blank" 
            rel="noopener noreferrer"
          >
            <div className="action-icon-circle bg-green-500/20 text-green-500">
              <MessageSquare size={20} />
            </div>
            <div className="action-btn-text">
              <span className="action-title">WhatsApp Message</span>
              <span className="action-detail">Instant messaging & photos</span>
            </div>
            <ExternalLink size={16} className="action-arrow-icon" />
          </a>

          {/* Email Draft */}
          <a 
            href={`mailto:${contact.email}?subject=${encodeURIComponent(`[CampusFind] Regarding ${item.title} (${item.status.toUpperCase()})`)}&body=${encodeURIComponent(`Hi ${contact.name},\n\nI am contacting you regarding the ${item.status} item "${item.title}" posted on the Campus Lost & Found portal.\n\nItem location: ${item.location}\n\nPlease let me know when and where we can meet to verify.\n\nBest regards,\n`)}`}
            className="contact-action-btn btn-email"
            target="_blank" 
            rel="noopener noreferrer"
          >
            <div className="action-icon-circle bg-indigo-500/20 text-indigo-500">
              <Mail size={20} />
            </div>
            <div className="action-btn-text">
              <span className="action-title">Campus Email</span>
              <span className="action-detail">{contact.email}</span>
            </div>
            <ExternalLink size={16} className="action-arrow-icon" />
          </a>
        </div>

        {/* Safety Notice */}
        <div className="safety-handover-notice">
          <p>
            💡 <strong>Campus Safety Tip:</strong> Meet in public campus areas (like the Library Front Desk or Central Canteen) when handing over valuable belongings.
          </p>
        </div>
      </div>
    </div>
  );
};
