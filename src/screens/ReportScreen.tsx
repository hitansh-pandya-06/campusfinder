import React, { useState } from 'react';
import { useItemStore } from '../store/useItemStore';
import { Header } from '../components/common/Header';
import { ImagePickerModal } from '../components/common/ImagePickerModal';
import { CATEGORIES } from '../constants/categories';
import { QUICK_LOCATION_TAGS, CAMPUS_LOCATIONS } from '../constants/locations';
import { ItemCategory, ItemStatus } from '../types/item';
import { 
  Camera, 
  MapPin, 
  Calendar, 
  User, 
  Phone, 
  Mail, 
  MessageSquare, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle,
  X,
  Gift,
  Building
} from 'lucide-react';
import './ReportScreen.css';

export const ReportScreen: React.FC = () => {
  const { addItem, userProfile, setActiveTab, setSelectedItem } = useItemStore();

  // Form State
  const [status, setStatus] = useState<ItemStatus>('lost');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ItemCategory>('Electronics');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [building, setBuilding] = useState('');
  const [room, setRoom] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [imageUrl, setImageUrl] = useState('');
  const [reward, setReward] = useState('');
  
  // Contact State pre-filled from User Profile
  const [contactName, setContactName] = useState(userProfile.name);
  const [contactEmail, setContactEmail] = useState(userProfile.email);
  const [contactPhone, setContactPhone] = useState(userProfile.phone);
  const [contactWhatsapp, setContactWhatsapp] = useState('');
  const [department, setDepartment] = useState(userProfile.department);
  const [rollNumber, setRollNumber] = useState(userProfile.studentId);

  // Validation State
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isImagePickerOpen, setIsImagePickerOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validate form fields
  const validateForm = () => {
    const errs: Record<string, string> = {};

    if (!title.trim()) {
      errs.title = 'Item title is required';
    } else if (title.trim().length < 3) {
      errs.title = 'Title must be at least 3 characters';
    }

    if (!description.trim()) {
      errs.description = 'Please describe the item (color, brand, distinguishing marks)';
    } else if (description.trim().length < 10) {
      errs.description = 'Description must be at least 10 characters';
    }

    if (!location.trim()) {
      errs.location = 'Campus location is required';
    }

    if (!date) {
      errs.date = 'Date is required';
    }

    if (!imageUrl) {
      errs.imageUrl = 'Please select or capture a photo of the item';
    }

    if (!contactName.trim()) {
      errs.contactName = 'Contact name is required';
    }

    if (!contactEmail.trim()) {
      errs.contactEmail = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(contactEmail)) {
      errs.contactEmail = 'Enter a valid email address';
    }

    if (!contactPhone.trim()) {
      errs.contactPhone = 'Phone number is required';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleLocationTagClick = (tag: string) => {
    setLocation(tag);
    if (errors.location) {
      setErrors(prev => ({ ...prev, location: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      // Scroll to first error
      const firstErrorKey = Object.keys(errors)[0];
      const el = document.getElementById(`field-${firstErrorKey}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setIsSubmitting(true);

    await addItem({
      title: title.trim(),
      description: description.trim(),
      category,
      status,
      location: location.trim(),
      building: building.trim() || undefined,
      room: room.trim() || undefined,
      date,
      imageUrl,
      reward: reward.trim() || undefined,
      contact: {
        name: contactName.trim(),
        email: contactEmail.trim(),
        phone: contactPhone.trim(),
        whatsapp: contactWhatsapp.trim() || undefined,
        department: department.trim() || undefined,
        rollNumber: rollNumber.trim() || undefined,
      },
    });

    setIsSubmitting(false);
    // Switch to Home or Item Details
    setActiveTab('home');
  };

  return (
    <div className="report-screen-wrapper">
      <Header title="Report an Item" subtitle="Campus Lost & Found Desk" />

      <form onSubmit={handleSubmit} className="report-form-container" noValidate>
        {/* Step 1: Report Type Toggle (Lost vs Found) */}
        <div className="report-section-card">
          <label className="section-card-title">What are you reporting?</label>
          <div className="report-type-toggle">
            <button
              type="button"
              className={`type-toggle-btn type-lost ${status === 'lost' ? 'active' : ''}`}
              onClick={() => setStatus('lost')}
            >
              <span className="type-toggle-emoji">🔍</span>
              <div className="type-toggle-text">
                <strong>I LOST Something</strong>
                <span>Help me find my item</span>
              </div>
            </button>

            <button
              type="button"
              className={`type-toggle-btn type-found ${status === 'found' ? 'active' : ''}`}
              onClick={() => setStatus('found')}
            >
              <span className="type-toggle-emoji">📦</span>
              <div className="type-toggle-text">
                <strong>I FOUND Something</strong>
                <span>Return to rightful owner</span>
              </div>
            </button>
          </div>
        </div>

        {/* Step 2: Item Details */}
        <div className="report-section-card">
          <label className="section-card-title">Item Details</label>

          {/* Item Name */}
          <div className="form-field-group" id="field-title">
            <label className="field-label" htmlFor="item-title-input">
              Item Title / Name <span className="required-star">*</span>
            </label>
            <input
              id="item-title-input"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors(prev => ({ ...prev, title: '' }));
              }}
              placeholder="e.g. Apple AirPods Pro with blue case"
              className={`form-input-control ${errors.title ? 'input-error' : ''}`}
            />
            {errors.title && <span className="field-error-msg">{errors.title}</span>}
          </div>

          {/* Category Picker */}
          <div className="form-field-group">
            <label className="field-label">
              Category <span className="required-star">*</span>
            </label>
            <div className="category-select-grid">
              {CATEGORIES.map((cat) => (
                <button
                  type="button"
                  key={cat.id}
                  className={`category-select-pill ${category === cat.id ? 'selected' : ''}`}
                  onClick={() => setCategory(cat.id)}
                >
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="form-field-group" id="field-description">
            <label className="field-label" htmlFor="item-desc-input">
              Detailed Description <span className="required-star">*</span>
            </label>
            <textarea
              id="item-desc-input"
              rows={3}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description) setErrors(prev => ({ ...prev, description: '' }));
              }}
              placeholder="Describe distinguishing marks, color, model, serial number, stickers, where it was left..."
              className={`form-input-control ${errors.description ? 'input-error' : ''}`}
            />
            {errors.description && <span className="field-error-msg">{errors.description}</span>}
          </div>

          {/* Reward (Optional for Lost Items) */}
          {status === 'lost' && (
            <div className="form-field-group">
              <label className="field-label" htmlFor="item-reward-input">
                <Gift size={14} className="text-amber-500 inline mr-1" />
                Finder Reward / Bounty (Optional)
              </label>
              <input
                id="item-reward-input"
                type="text"
                value={reward}
                onChange={(e) => setReward(e.target.value)}
                placeholder="e.g. $20 Treat, Free Coffee, etc."
                className="form-input-control"
              />
            </div>
          )}
        </div>

        {/* Step 3: Location & Date */}
        <div className="report-section-card">
          <label className="section-card-title">Campus Location & Date</label>

          {/* Quick Location Pills */}
          <div className="quick-tags-box">
            <span className="quick-tags-label">Quick select location:</span>
            <div className="quick-tags-scroll">
              {QUICK_LOCATION_TAGS.map((tag) => (
                <button
                  type="button"
                  key={tag}
                  className={`quick-loc-tag ${location === tag ? 'active' : ''}`}
                  onClick={() => handleLocationTagClick(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Location Input */}
          <div className="form-field-group" id="field-location">
            <label className="field-label" htmlFor="item-location-input">
              Specific Location / Area <span className="required-star">*</span>
            </label>
            <div className="input-with-icon">
              <MapPin size={16} className="input-leading-icon" />
              <input
                id="item-location-input"
                type="text"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  if (errors.location) setErrors(prev => ({ ...prev, location: '' }));
                }}
                placeholder="e.g. Central Library (2nd Floor Study Table #14)"
                className={`form-input-control ${errors.location ? 'input-error' : ''}`}
              />
            </div>
            {errors.location && <span className="field-error-msg">{errors.location}</span>}
          </div>

          {/* Date Picker */}
          <div className="form-field-group" id="field-date">
            <label className="field-label" htmlFor="item-date-input">
              Date {status === 'lost' ? 'Lost' : 'Found'} <span className="required-star">*</span>
            </label>
            <div className="input-with-icon">
              <Calendar size={16} className="input-leading-icon" />
              <input
                id="item-date-input"
                type="date"
                value={date}
                max={new Date().toISOString().split('T')[0]}
                onChange={(e) => {
                  setDate(e.target.value);
                  if (errors.date) setErrors(prev => ({ ...prev, date: '' }));
                }}
                className={`form-input-control ${errors.date ? 'input-error' : ''}`}
              />
            </div>
            {errors.date && <span className="field-error-msg">{errors.date}</span>}
          </div>
        </div>

        {/* Step 4: Photo Selection */}
        <div className="report-section-card" id="field-imageUrl">
          <label className="section-card-title">
            Photo of the Item <span className="required-star">*</span>
          </label>

          {imageUrl ? (
            <div className="image-preview-box">
              <img src={imageUrl} alt="Item Preview" className="preview-img" />
              <button 
                type="button" 
                className="remove-img-btn"
                onClick={() => setImageUrl('')}
                aria-label="Remove image"
              >
                <X size={16} />
              </button>
              <button
                type="button"
                className="change-img-btn btn-secondary"
                onClick={() => setIsImagePickerOpen(true)}
              >
                <span>Change Photo</span>
              </button>
            </div>
          ) : (
            <div 
              className={`upload-dropzone ${errors.imageUrl ? 'dropzone-error' : ''}`}
              onClick={() => setIsImagePickerOpen(true)}
            >
              <div className="dropzone-icon-circle">
                <Camera size={26} />
              </div>
              <span className="dropzone-text">Take Photo or Select from Gallery</span>
              <span className="dropzone-sub">Supports Camera, Uploads & Instant Samples</span>
            </div>
          )}
          {errors.imageUrl && <span className="field-error-msg mt-2 block">{errors.imageUrl}</span>}
        </div>

        {/* Step 5: Contact Information */}
        <div className="report-section-card">
          <label className="section-card-title">Your Contact Information</label>
          <p className="section-card-subtitle">
            Students who find or recognize your item will use this to reach out.
          </p>

          <div className="form-field-group" id="field-contactName">
            <label className="field-label" htmlFor="contact-name-input">
              Full Name <span className="required-star">*</span>
            </label>
            <div className="input-with-icon">
              <User size={16} className="input-leading-icon" />
              <input
                id="contact-name-input"
                type="text"
                value={contactName}
                onChange={(e) => {
                  setContactName(e.target.value);
                  if (errors.contactName) setErrors(prev => ({ ...prev, contactName: '' }));
                }}
                placeholder="Alex Johnson"
                className={`form-input-control ${errors.contactName ? 'input-error' : ''}`}
              />
            </div>
            {errors.contactName && <span className="field-error-msg">{errors.contactName}</span>}
          </div>

          <div className="form-row-2col">
            <div className="form-field-group" id="field-contactPhone">
              <label className="field-label" htmlFor="contact-phone-input">
                Phone Number <span className="required-star">*</span>
              </label>
              <div className="input-with-icon">
                <Phone size={16} className="input-leading-icon" />
                <input
                  id="contact-phone-input"
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => {
                    setContactPhone(e.target.value);
                    if (errors.contactPhone) setErrors(prev => ({ ...prev, contactPhone: '' }));
                  }}
                  placeholder="+1 (555) 000-0000"
                  className={`form-input-control ${errors.contactPhone ? 'input-error' : ''}`}
                />
              </div>
              {errors.contactPhone && <span className="field-error-msg">{errors.contactPhone}</span>}
            </div>

            <div className="form-field-group" id="field-contactEmail">
              <label className="field-label" htmlFor="contact-email-input">
                Campus Email <span className="required-star">*</span>
              </label>
              <div className="input-with-icon">
                <Mail size={16} className="input-leading-icon" />
                <input
                  id="contact-email-input"
                  type="email"
                  value={contactEmail}
                  onChange={(e) => {
                    setContactEmail(e.target.value);
                    if (errors.contactEmail) setErrors(prev => ({ ...prev, contactEmail: '' }));
                  }}
                  placeholder="alex@campus.edu"
                  className={`form-input-control ${errors.contactEmail ? 'input-error' : ''}`}
                />
              </div>
              {errors.contactEmail && <span className="field-error-msg">{errors.contactEmail}</span>}
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="report-submit-box">
          <button 
            type="submit" 
            className="btn-primary report-submit-btn"
            disabled={isSubmitting}
          >
            <CheckCircle2 size={18} />
            <span>{isSubmitting ? 'Publishing Report...' : `Publish ${status.toUpperCase()} Report`}</span>
          </button>
        </div>
      </form>

      {/* Image Picker Modal */}
      <ImagePickerModal
        isOpen={isImagePickerOpen}
        onClose={() => setIsImagePickerOpen(false)}
        onSelectImage={(url) => {
          setImageUrl(url);
          if (errors.imageUrl) setErrors(prev => ({ ...prev, imageUrl: '' }));
        }}
      />
    </div>
  );
};
