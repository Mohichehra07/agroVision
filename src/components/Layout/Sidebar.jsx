import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ShoppingBag, MessageSquare, ScanLine, HelpCircle, Star, Sparkles } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const navItems = [
    { name: 'Asosiy', path: '/', icon: <Home size={24} /> },
    { name: 'Market', path: '/market', icon: <ShoppingBag size={24} /> },
    { name: 'AI Chat', path: '/chat', icon: <MessageSquare size={24} /> },
    { name: 'Skaner (AI)', path: '/scanner', icon: <ScanLine size={24} />, premium: true },
    { name: 'Expert Q&A', path: '/expert', icon: <HelpCircle size={24} /> },
  ];

  return (
    <nav className="sidebar glass-panel">
      <div className="sidebar-logo">
        <div className="logo-icon animate-pulse-glow">
           <Sparkles className="text-primary" size={28} />
        </div>
        <span className="text-xl font-bold text-gradient">AgroVision</span>
      </div>
      
      <div className="sidebar-links">
        {navItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path} 
            className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''} ${item.premium ? 'premium-link' : ''}`}
          >
            {item.icon}
            <span className="link-text">{item.name}</span>
            {item.premium && <Star size={14} className="premium-icon" fill="currentColor" />}
          </NavLink>
        ))}
      </div>
      
      <div className="sidebar-footer">
         <NavLink to="/premium" className="btn-primary w-full shadow-md text-center">
           Premium Olish
         </NavLink>
      </div>
    </nav>
  );
};

export default Sidebar;
