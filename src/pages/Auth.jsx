import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import './Auth.css';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('user', JSON.stringify({ name: isLogin ? 'Fermer Ahmedov' : 'Yangi Foydalanuvchi', phone: '+998 90 123 45 67' }));
    navigate('/profile');
  };

  return (
    <div className="auth-container">
      <div className="auth-card glass-panel animate-fade-in">
        <div className="flex flex-col items-center mb-8">
           <div className="logo-icon mb-4">
              <Sparkles className="text-primary" size={40} />
           </div>
           <h1 className="text-2xl font-bold text-gradient">AgroVision</h1>
           <p className="text-muted mt-2 text-center" style={{fontSize: '0.875rem'}}>Fermerlar uchun sun'iy intellektga asoslangan platforma</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
           {!isLogin && (
             <div className="form-group">
               <label>Ism</label>
               <input type="text" placeholder="Ismingizni kiriting" required />
             </div>
           )}
           <div className="form-group">
             <label>Telefon raqam</label>
             <input type="tel" placeholder="+998 90 123 45 67" required />
           </div>
           <div className="form-group">
             <label>Parol</label>
             <input type="password" placeholder="••••••••" required />
           </div>
           
           <button type="submit" className="btn-primary w-full mt-4">
             {isLogin ? 'Tizimga kirish' : "Ro'yxatdan o'tish"} <ArrowRight size={18} />
           </button>
        </form>

        <div className="mt-6 text-center text-sm">
           <span className="text-muted">{isLogin ? "Akkauntingiz yo'qmi?" : "Akkauntingiz bormi?"}</span>
           <button onClick={() => setIsLogin(!isLogin)} className="text-primary font-bold ml-2">
             {isLogin ? "Ro'yxatdan o'tish" : "Kirish"}
           </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
