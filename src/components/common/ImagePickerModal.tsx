import React, { useRef } from 'react';
import { X, Camera, Image as ImageIcon, Sparkles, Upload } from 'lucide-react';
import './ImagePickerModal.css';

interface ImagePickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectImage: (imageUrl: string) => void;
}

const SAMPLE_CAMPUS_IMAGES = [
  { label: 'AirPods / Earbuds', url: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=600&q=80' },
  { label: 'Student ID Card', url: 'https://images.unsplash.com/photo-1578836537282-3171d77f8632?auto=format&fit=crop&w=600&q=80' },
  { label: 'Graphing Calculator', url: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=600&q=80' },
  { label: 'Water Bottle', url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80' },
  { label: 'Leather Wallet', url: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80' },
  { label: 'Textbook / Notes', url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80' },
  { label: 'Charger & Cables', url: 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?auto=format&fit=crop&w=600&q=80' },
  { label: 'Backpack / Bag', url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80' },
  { label: 'House / Room Keys', url: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=600&q=80' },
];

export const ImagePickerModal: React.FC<ImagePickerModalProps> = ({ isOpen, onClose, onSelectImage }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          onSelectImage(reader.result);
          onClose();
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSampleClick = (url: string) => {
    onSelectImage(url);
    onClose();
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-backdrop" onClick={onClose} />

      <div className="modal-sheet-card image-picker-card">
        <div className="modal-sheet-header">
          <div>
            <h3 className="modal-sheet-title">Select Item Photo</h3>
            <p className="modal-sheet-subtitle">Upload a photo from your device or choose a sample.</p>
          </div>
          <button className="modal-close-icon-btn" onClick={onClose} aria-label="Close image picker">
            <X size={20} />
          </button>
        </div>

        {/* Hidden file input for native device upload / camera */}
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileUpload} 
          accept="image/*" 
          style={{ display: 'none' }} 
        />

        {/* Primary Action Buttons */}
        <div className="picker-main-actions">
          <button 
            className="picker-action-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="picker-icon-box bg-indigo-500/20 text-indigo-500">
              <Camera size={22} />
            </div>
            <span>Camera / Device Gallery</span>
          </button>

          <button 
            className="picker-action-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="picker-icon-box bg-emerald-500/20 text-emerald-500">
              <Upload size={22} />
            </div>
            <span>Upload Image File</span>
          </button>
        </div>

        {/* Quick Sample Photos */}
        <div className="sample-photos-section">
          <div className="sample-section-header">
            <Sparkles size={14} className="text-amber-500" />
            <span>Or Pick Instant Campus Sample</span>
          </div>

          <div className="sample-photos-grid">
            {SAMPLE_CAMPUS_IMAGES.map((sample, idx) => (
              <button
                key={idx}
                className="sample-photo-item"
                onClick={() => handleSampleClick(sample.url)}
              >
                <img src={sample.url} alt={sample.label} />
                <span className="sample-photo-label">{sample.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
