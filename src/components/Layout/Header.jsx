import React, { useState, useEffect } from 'react';
import { Bell, Search, Wifi, WifiOff } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const location = useLocation();
  const isAuth = localStorage.getItem('isAuthenticated') === 'true';

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <header className="header glass-panel">
      <div className="flex items-center gap-3">
         <Link to="/">
             <img src="/logo.png" alt="Logo" className="w-10 h-10 object-contain" style={{width: '40px'}} />
         </Link>
         <span className="font-bold text-xl text-gradient hidden-mobile">AgroVision</span>
      </div>

      <div className="header-search">
        <Search className="search-icon" size={20} />
        <input type="text" placeholder="Ilova bo'yicha qidirish..." className="search-input" />
      </div>
      
      <div className="header-actions">
        <div className="flex items-center gap-2 mr-2 hidden-mobile" title={isOnline ? "Online" : "Offline"}>
           {isOnline ? <Wifi className="text-primary-color" size={20} /> : <WifiOff className="text-error" style={{color: '#ef4444'}} size={20} />}
           <span className="text-xs font-bold" style={{color: isOnline ? 'var(--primary-color)' : '#ef4444'}}>
              {isOnline ? 'Onlayn' : 'Oflayn'}
           </span>
        </div>
        
        {/* Mobile only icon */}
        <div className="md:hidden flex items-center mr-1" style={{display: 'flex', '@media (min-width: 768px)': {display: 'none'}}}>
             {!isOnline && <WifiOff className="text-error" style={{color: '#ef4444'}} size={20} />}
        </div>

        <Link to="/notifications" className="icon-btn text-muted" style={{textDecoration: 'none'}}>
          <Bell size={24} />
          <span className="badge-dot"></span>
        </Link>
        <div className="user-profile ml-2">
           {isAuth ? (
               <Link to="/profile" className="btn-primary" style={{padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                  Profil
               </Link>
           ) : (
               <Link to="/auth" className="btn-primary" style={{padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                  Kirish <span className="hidden-mobile">&nbsp;/ Ro'yxatdan o'tish</span>
               </Link>
           )}
        </div>
      </div>
    </header>
  );
};

export default Header;
