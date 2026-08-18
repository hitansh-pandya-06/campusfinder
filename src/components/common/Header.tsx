import React from 'react';
import { Compass, Moon, Sun, Bell, RotateCcw } from 'lucide-react';
import { useThemeStore } from '../../store/useThemeStore';
import { useItemStore } from '../../store/useItemStore';
import './Header.css';

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

export const Header: React.FC<HeaderProps> = ({ title = 'CampusFind', subtitle = 'Lost & Found Portal' }) => {
  const { theme, toggleTheme } = useThemeStore();
  const { activeTab, userProfile, resetToDefaults } = useItemStore();

  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="brand-logo-icon">
          <Compass size={22} className="logo-compass" />
        </div>
        <div className="brand-text">
          <h1 className="header-title">{title}</h1>
          <span className="header-subtitle">{subtitle}</span>
        </div>
      </div>

      <div className="header-actions">
        {/* Reset Data Button */}
        <button 
          className="header-icon-btn" 
          onClick={resetToDefaults}
          title="Reset to Campus Sample Data"
          aria-label="Reset Sample Data"
        >
          <RotateCcw size={16} />
        </button>

        {/* Dark/Light Mode Toggle */}
        <button 
          className="header-icon-btn theme-toggle-btn" 
          onClick={toggleTheme}
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <Sun size={17} className="text-amber-400" /> : <Moon size={17} className="text-indigo-600" />}
        </button>

        {/* User Mini Avatar */}
        <div className="header-user-avatar" title={`Signed in as ${userProfile.name}`}>
          <img src={userProfile.avatarUrl} alt={userProfile.name} />
        </div>
      </div>
    </header>
  );
};
