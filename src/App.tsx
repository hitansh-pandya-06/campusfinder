import React, { useEffect, useState } from 'react';
import { useItemStore } from './store/useItemStore';
import { useThemeStore } from './store/useThemeStore';
import { HomeScreen } from './screens/HomeScreen';
import { ReportScreen } from './screens/ReportScreen';
import { ItemDetailScreen } from './screens/ItemDetailScreen';
import { MyReportsScreen } from './screens/MyReportsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { BottomNavBar } from './components/navigation/BottomNavBar';
import { Toast } from './components/common/Toast';
import { Wifi, Battery, Smartphone, Monitor, Sparkles } from 'lucide-react';
import './App.css';

export const App: React.FC = () => {
  const { activeTab, selectedItem, setSelectedItem, loadData, isLoading } = useItemStore();
  const { theme } = useThemeStore();
  const [isPhoneFrame, setIsPhoneFrame] = useState(true);
  const [currentTime, setCurrentTime] = useState('9:41');

  // Load persistent data & set initial theme
  useEffect(() => {
    loadData();
    document.documentElement.setAttribute('data-theme', theme);

    // Update digital clock in mobile status bar
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="app-simulator-container">
      {/* Top Desktop Controls Bar */}
      <div className="desktop-view-toggle-bar">
        <div className="app-recruitment-tag">
          <Sparkles size={14} className="text-amber-400" />
          <span>CAMPUS LOST & FOUND • MOBILE APP</span>
        </div>

        <div className="frame-toggle-buttons">
          <button 
            className={`frame-btn ${isPhoneFrame ? 'active' : ''}`}
            onClick={() => setIsPhoneFrame(true)}
            title="Mobile Device Mockup View"
          >
            <Smartphone size={15} />
            <span>Mobile Frame</span>
          </button>
          <button 
            className={`frame-btn ${!isPhoneFrame ? 'active' : ''}`}
            onClick={() => setIsPhoneFrame(false)}
            title="Responsive Full View"
          >
            <Monitor size={15} />
            <span>Full Responsive View</span>
          </button>
        </div>
      </div>

      {/* Main Mobile App Frame */}
      <div className={`mobile-device-frame ${!isPhoneFrame ? 'full-screen-mode' : ''}`}>
        {/* Dynamic Island / Status Bar */}
        <div className="device-notch-bar">
          <span className="status-time">{currentTime}</span>
          <div className="notch-pill" />
          <div className="status-icons">
            <Wifi size={13} className="mr-1" />
            <Battery size={15} />
          </div>
        </div>

        {/* In-App Floating Toast Notifications */}
        <Toast />

        {/* Screen Content Container */}
        <main className="screen-scroll-container">
          {selectedItem ? (
            <ItemDetailScreen 
              item={selectedItem} 
              onBack={() => setSelectedItem(null)} 
            />
          ) : (
            <>
              {activeTab === 'home' && <HomeScreen />}
              {activeTab === 'report' && <ReportScreen />}
              {activeTab === 'my-reports' && <MyReportsScreen />}
              {activeTab === 'profile' && <ProfileScreen />}
            </>
          )}
        </main>

        {/* Bottom Tab Navigation Bar */}
        <BottomNavBar />
      </div>
    </div>
  );
};
