import React, { useEffect, useState } from 'react';
import { User, LogOut, Settings, Award, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
   const [user, setUser] = useState({ name: '', phone: '' });
   const navigate = useNavigate();

   useEffect(() => {
      const stored = localStorage.getItem('user');
      const isAuth = localStorage.getItem('isAuthenticated') === 'true';
      if (isAuth && stored) {
         setUser(JSON.parse(stored));
      } else {
         navigate('/auth');
      }
   }, [navigate]);

   const handleLogout = () => {
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('user');
      navigate('/');
   };

   return (
       <div className="flex flex-col h-full animate-fade-in relative container mx-auto p-4 max-w-md">
           <h1 className="text-2xl font-bold mb-6 mt-4">Mening Profilim</h1>
           
           <div className="glass-panel p-6 rounded-xl flex items-center gap-4 mb-6 relative overflow-hidden" style={{borderColor: 'var(--primary-color)'}}>
               <div className="bg-green-100 p-4 rounded-full text-primary-color flex-shrink-0" style={{backgroundColor: '#dcfce7'}}>
                  <User size={40} />
               </div>
               <div>
                  <h2 className="font-bold text-xl">{user.name}</h2>
                  <p className="text-muted">{user.phone}</p>
               </div>
               <div className="absolute top-0 right-0 p-2 bg-primary-color text-white rounded-bl-xl font-bold text-xs">
                   PREMIUM
               </div>
           </div>

           <div className="flex flex-col gap-3">
               <button className="flex items-center gap-3 p-4 rounded-lg bg-white border border-color transition hover:shadow-md cursor-pointer text-left" style={{backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)'}}>
                   <Award className="text-accent-color" />
                   <div>
                      <h3 className="font-bold">Mening yutuqlarim</h3>
                      <p className="text-xs text-muted">Aktiv dehqon statusi</p>
                   </div>
               </button>

               <button className="flex items-center gap-3 p-4 rounded-lg bg-white border border-color transition hover:shadow-md cursor-pointer text-left" style={{backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)'}}>
                   <MapPin className="text-secondary-color" />
                   <div>
                      <h3 className="font-bold">Fermer xo'jaligi manzili</h3>
                      <p className="text-xs text-muted">Toshkent, Qibray</p>
                   </div>
               </button>

               <button className="flex items-center gap-3 p-4 rounded-lg bg-white border border-color transition hover:shadow-md cursor-pointer text-left" style={{backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)'}}>
                   <Settings className="text-muted" />
                   <div>
                      <h3 className="font-bold">Sozlamalar</h3>
                      <p className="text-xs text-muted">Til va mavzu</p>
                   </div>
               </button>
           </div>

           <button onClick={handleLogout} className="flex items-center justify-center gap-2 mt-8 py-3 rounded-lg text-red-500 bg-red-50 hover:bg-red-100 font-bold transition w-full border border-red-200">
               <LogOut size={20} /> Tizimdan chiqish
           </button>
       </div>
   );
};

export default Profile;
