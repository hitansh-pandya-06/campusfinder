import React, { useState } from 'react';
import { useItemStore } from '../store/useItemStore';
import { useThemeStore } from '../store/useThemeStore';
import { Header } from '../components/common/Header';
import { 
  User, 
  Mail, 
  Phone, 
  Edit3, 
  ShieldCheck, 
  Award, 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle, 
  HelpCircle,
  FileText,
  RotateCcw,
  Moon,
  Sun,
  Save,
  X,
  QrCode
} from 'lucide-react';
import './ProfileScreen.css';

export const ProfileScreen: React.FC = () => {
  const { items, userProfile, updateProfile, resetToDefaults, setActiveTab } = useItemStore();
  const { theme, toggleTheme } = useThemeStore();

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ ...userProfile });

  // Compute live dynamic statistics across all application items
  const totalItems = items.length;
  const lostCount = items.filter(i => i.status === 'lost').length;
  const foundCount = items.filter(i => i.status === 'found').length;
  const claimedCount = items.filter(i => i.status === 'claimed').length;

  const userReportedItems = items.filter(i => i.isUserReported);
  const userTotalReports = userReportedItems.length;
  const userLostReports = userReportedItems.filter(i => i.status === 'lost').length;
  const userFoundReports = userReportedItems.filter(i => i.status === 'found').length;
  const userClaimedReports = userReportedItems.filter(i => i.status === 'claimed').length;

  // Recovery Rate calculation
  const recoveryRate = totalItems > 0 ? Math.round((claimedCount / totalItems) * 100) : 0;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile(editForm);
    setIsEditing(false);
  };

  return (
    <div className="profile-screen-wrapper">
      <Header title="Student Profile" subtitle="Campus ID & Activity" />

      <div className="profile-content-container">
        {/* Digital Campus Student ID Card */}
        <div className="campus-id-card">
          <div className="id-card-top">
            <div className="id-university-badge">
              <span className="uni-name">UNIVERSITY CAMPUS</span>
              <span className="uni-sub">STUDENT IDENTIFICATION</span>
            </div>
            <div className="id-status-badge">
              <ShieldCheck size={14} />
              <span>ACTIVE</span>
            </div>
          </div>

          <div className="id-card-body">
            <div className="id-avatar-wrapper">
              <img src={userProfile.avatarUrl} alt={userProfile.name} className="id-avatar-img" />
            </div>
            <div className="id-student-info">
              <h2 className="id-student-name">{userProfile.name}</h2>
              <span className="id-dept-text">{userProfile.department}</span>
              <div className="id-num-chip">
                <span>ID: {userProfile.studentId}</span>
              </div>
            </div>
          </div>

          <div className="id-card-footer">
            <div className="id-contact-meta">
              <div className="id-contact-item">
                <Mail size={12} />
                <span>{userProfile.email}</span>
              </div>
              <div className="id-contact-item">
                <Phone size={12} />
                <span>{userProfile.phone}</span>
              </div>
            </div>
            <button 
              className="id-edit-btn"
              onClick={() => {
                setEditForm({ ...userProfile });
                setIsEditing(true);
              }}
              title="Edit Profile Information"
            >
              <Edit3 size={14} />
              <span>Edit</span>
            </button>
          </div>
        </div>

        {/* Dynamic Computed Analytics Grid */}
        <div className="profile-section-card">
          <div className="section-header-row">
            <h3 className="profile-card-title">Campus Recovery Analytics</h3>
            <span className="live-data-badge">
              <span className="live-dot" />
              <span>LIVE DATA</span>
            </span>
          </div>

          <div className="analytics-stats-grid">
            {/* Total Active Reports */}
            <div className="stat-box box-total">
              <div className="stat-icon-wrap">
                <FileText size={18} />
              </div>
              <span className="stat-number">{totalItems}</span>
              <span className="stat-label">Total Reports</span>
            </div>

            {/* Lost Items */}
            <div className="stat-box box-lost">
              <div className="stat-icon-wrap">
                <AlertCircle size={18} />
              </div>
              <span className="stat-number">{lostCount}</span>
              <span className="stat-label">Lost Items</span>
            </div>

            {/* Found Items */}
            <div className="stat-box box-found">
              <div className="stat-icon-wrap">
                <HelpCircle size={18} />
              </div>
              <span className="stat-number">{foundCount}</span>
              <span className="stat-label">Found Items</span>
            </div>

            {/* Claimed Items */}
            <div className="stat-box box-claimed">
              <div className="stat-icon-wrap">
                <CheckCircle2 size={18} />
              </div>
              <span className="stat-number">{claimedCount}</span>
              <span className="stat-label">Resolved / Claimed</span>
            </div>
          </div>

          {/* Recovery Rate Progress Bar */}
          <div className="recovery-rate-block">
            <div className="rate-header">
              <div className="rate-title">
                <TrendingUp size={16} className="text-emerald-500" />
                <span>Campus Recovery Rate</span>
              </div>
              <strong className="rate-percent">{recoveryRate}%</strong>
            </div>
            <div className="progress-bar-track">
              <div 
                className="progress-bar-fill"
                style={{ width: `${recoveryRate}%` }}
              />
            </div>
            <span className="rate-caption">
              {claimedCount} out of {totalItems} items successfully returned to owners.
            </span>
          </div>
        </div>

        {/* User's Contribution Statistics */}
        <div className="profile-section-card">
          <h3 className="profile-card-title">My Contributions</h3>
          <div className="my-contributions-row">
            <div className="contrib-item">
              <span className="contrib-num">{userTotalReports}</span>
              <span className="contrib-label">Reports Filed</span>
            </div>
            <div className="contrib-divider" />
            <div className="contrib-item">
              <span className="contrib-num text-rose-500">{userLostReports}</span>
              <span className="contrib-label">Lost Reports</span>
            </div>
            <div className="contrib-divider" />
            <div className="contrib-item">
              <span className="contrib-num text-cyan-500">{userFoundReports}</span>
              <span className="contrib-label">Found Reports</span>
            </div>
            <div className="contrib-divider" />
            <div className="contrib-item">
              <span className="contrib-num text-emerald-500">{userClaimedReports}</span>
              <span className="contrib-label">Resolved</span>
            </div>
          </div>
          <button 
            className="btn-secondary view-my-reports-btn"
            onClick={() => setActiveTab('my-reports')}
          >
            <FileText size={16} />
            <span>Manage My Reports</span>
          </button>
        </div>

        {/* App Settings & Theme */}
        <div className="profile-section-card">
          <h3 className="profile-card-title">App Preferences & Data</h3>
          
          <div className="settings-list">
            <div className="setting-item-row" onClick={toggleTheme}>
              <div className="setting-label-group">
                {theme === 'dark' ? <Moon size={18} className="text-indigo-400" /> : <Sun size={18} className="text-amber-500" />}
                <div>
                  <strong>Appearance Theme</strong>
                  <span>Current: {theme === 'dark' ? 'Dark Mode (OLED Slate)' : 'Light Mode (Modern)'}</span>
                </div>
              </div>
              <span className="theme-toggle-indicator">{theme === 'dark' ? '🌙 Dark' : '☀️ Light'}</span>
            </div>

            <div className="setting-item-row" onClick={resetToDefaults}>
              <div className="setting-label-group">
                <RotateCcw size={18} className="text-rose-400" />
                <div>
                  <strong>Reset to Campus Sample Data</strong>
                  <span>Reload original 8 campus seed reports</span>
                </div>
              </div>
              <span className="reset-data-text">Reset</span>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-backdrop" onClick={() => setIsEditing(false)} />
          <div className="modal-sheet-card edit-profile-sheet">
            <div className="modal-sheet-header">
              <h3 className="modal-sheet-title">Edit Student Profile</h3>
              <button className="modal-close-icon-btn" onClick={() => setIsEditing(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="edit-profile-form">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  required
                  className="form-input-control"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Student ID / Roll No</label>
                <input
                  type="text"
                  value={editForm.studentId}
                  onChange={(e) => setEditForm({ ...editForm, studentId: e.target.value })}
                  required
                  className="form-input-control"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Department / Branch</label>
                <input
                  type="text"
                  value={editForm.department}
                  onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                  required
                  className="form-input-control"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Campus Email</label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  required
                  className="form-input-control"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Contact Phone</label>
                <input
                  type="tel"
                  value={editForm.phone}
                  onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                  required
                  className="form-input-control"
                />
              </div>

              <div className="edit-profile-actions">
                <button type="button" className="btn-secondary" onClick={() => setIsEditing(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  <Save size={16} />
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
