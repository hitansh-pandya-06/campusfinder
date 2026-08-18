import React from 'react';
import { Home, Plus, FileText, User, Bookmark } from 'lucide-react';
import { useItemStore } from '../../store/useItemStore';
import { ActiveTab } from '../../types/item';
import './BottomNavBar.css';

export const BottomNavBar: React.FC = () => {
  const { activeTab, setActiveTab, items, setSelectedItem } = useItemStore();

  const handleTabClick = (tab: ActiveTab) => {
    setSelectedItem(null); // Return from detail view if open
    setActiveTab(tab);
  };

  const userReportsCount = items.filter(i => i.isUserReported).length;
  const bookmarkedCount = items.filter(i => i.isBookmarked).length;

  return (
    <nav className="bottom-nav-bar" role="navigation" aria-label="Main Navigation">
      {/* Home Feed */}
      <button 
        className={`nav-tab-item ${activeTab === 'home' ? 'active' : ''}`}
        onClick={() => handleTabClick('home')}
        aria-label="Home Feed"
      >
        <Home size={22} className="nav-icon" />
        <span className="nav-label">Home</span>
      </button>

      {/* Report Button (Prominent Floating +) */}
      <button 
        className={`nav-report-btn ${activeTab === 'report' ? 'active' : ''}`}
        onClick={() => handleTabClick('report')}
        aria-label="Report Lost or Found Item"
      >
        <div className="nav-report-circle">
          <Plus size={26} className="nav-plus-icon" />
        </div>
        <span className="nav-label">Report</span>
      </button>

      {/* My Reports */}
      <button 
        className={`nav-tab-item ${activeTab === 'my-reports' ? 'active' : ''}`}
        onClick={() => handleTabClick('my-reports')}
        aria-label="My Reports"
      >
        <div className="nav-icon-wrapper">
          <FileText size={22} className="nav-icon" />
          {userReportsCount > 0 && (
            <span className="nav-badge">{userReportsCount}</span>
          )}
        </div>
        <span className="nav-label">My Reports</span>
      </button>

      {/* Profile */}
      <button 
        className={`nav-tab-item ${activeTab === 'profile' ? 'active' : ''}`}
        onClick={() => handleTabClick('profile')}
        aria-label="Student Profile"
      >
        <User size={22} className="nav-icon" />
        <span className="nav-label">Profile</span>
      </button>
    </nav>
  );
};
