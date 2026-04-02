import React, { useState } from 'react';
import { Star, MapPin, Search, Crown, Loader2 } from 'lucide-react';
import './Market.css';

const Market = () => {
  const [activeTab, setActiveTab] = useState('medicines');
  const [isLoading, setIsLoading] = useState(false);
  
  const medicines = [
    { id: 1, name: "Fitosporin-M", disease: "Fitoftoroz", price: "25 000 so'm", rating: 4.8, location: "Toshkent", icon: "🧪" },
    { id: 2, name: "Xlorpirifos 48%", disease: "G'o'za qurti", price: "45 000 so'm/l", rating: 4.5, location: "Sirdaryo", icon: "💧" },
    { id: 3, name: "Azofoska", disease: "Oziqlantirish", price: "12 000 so'm/kg", rating: 4.9, location: "Farg'ona", icon: "🌱" },
    { id: 4, name: "Tiovit Jet", disease: "Unshudring", price: "15 000 so'm", rating: 4.6, location: "Samarqand", icon: "🌿" }
  ];

  const crops = [
    { id: 1, name: "Pomidor (Nav: Yusupov)", seller: "Anvar aka", price: "4 000 so'm/kg", location: "Zangiota", icon: "🍅" },
    { id: 2, name: "Qovun (Nav: Torpedo)", seller: "Bobur aka", price: "12 000 so'm/dona", location: "Jizzax", icon: "🍈" },
    { id: 3, name: "Kartoshka (Gala)", seller: "Rustam aka", price: "3 500 so'm/kg", location: "Bulung'ur", icon: "🥔" },
    { id: 4, name: "Olma (Semerenko)", seller: "Olim uka", price: "7 000 so'm/kg", location: "Quba", icon: "🍏" }
  ];

  const handleTabChange = (tab) => {
     setActiveTab(tab);
     setIsLoading(true);
     setTimeout(() => setIsLoading(false), 600);
  };

  return (
    <div className="market-container">
      <div className="flex justify-between items-center mb-6">
         <h1 className="text-2xl font-bold">Market</h1>
         <button className="btn-secondary text-accent-color flex gap-2 items-center" style={{padding: '0.5rem 1rem'}}>
            <Crown size={18} className="hidden-mobile" /> Sotuvchi bo'lish
         </button>
      </div>

      <div className="search-bar mb-6">
         <div className="glass-panel flex items-center p-2 rounded-full search-wrapper">
             <Search size={20} className="text-muted ml-2" />
             <input type="text" placeholder="Qidirish..." className="search-input w-full p-2" />
         </div>
      </div>

      <div className="market-tabs flex gap-4 mb-6">
         <button 
           className={`tab-btn flex-1 ${activeTab === 'medicines' ? 'active' : ''}`}
           onClick={() => handleTabChange('medicines')}
         >
           Dorilar
         </button>
         <button 
           className={`tab-btn flex-1 ${activeTab === 'crops' ? 'active' : ''}`}
           onClick={() => handleTabChange('crops')}
         >
           Ekinlar
         </button>
      </div>

      <div className="market-content grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4" style={{ minHeight: '200px' }}>
         {isLoading ? (
             <div className="flex justify-center items-center w-full col-span-2 lg:col-span-4 py-10">
                 <Loader2 size={40} className="text-primary-color animate-spin" />
             </div>
         ) : activeTab === 'medicines' ? (
           medicines.map((item, i) => (
             <div key={item.id} className={`product-card card animate-fade-in animate-delay-${i % 3 + 1} flex flex-col justify-between`} style={{padding: '1rem'}}>
                 <div className="flex justify-between items-start mb-2">
                    <div className="product-icon text-3xl">{item.icon}</div>
                    <div className="rating flex items-center gap-1 text-accent-color font-bold text-sm">
                       <Star size={14} fill="currentColor" /> {item.rating}
                    </div>
                 </div>
                 <h3 className="text-sm md:text-base font-bold truncate">{item.name}</h3>
                 <p className="badge mt-2 mb-2 text-xs truncate self-start">{item.disease}</p>
                 <div className="mt-auto border-t pt-2 border-color flex flex-col gap-1">
                    <span className="font-bold text-primary-color text-sm">{item.price}</span>
                    <button className="text-secondary-color flex items-center gap-1 text-xs font-bold border-none" style={{background: 'none', padding: 0}}>
                       <MapPin size={12} /> {item.location}
                    </button>
                 </div>
             </div>
           ))
         ) : (
           crops.map((item, i) => (
             <div key={item.id} className={`product-card card animate-fade-in animate-delay-${i % 3 + 1} flex flex-col justify-between`} style={{padding: '1rem'}}>
                 <div className="flex justify-between items-start mb-2">
                    <div className="product-icon text-3xl">{item.icon}</div>
                    <div className="seller-badge text-xs text-muted truncate">Sotuvchi: {item.seller}</div>
                 </div>
                 <h3 className="text-sm md:text-base font-bold truncate">{item.name}</h3>
                 <div className="mt-auto border-t pt-2 border-color flex flex-col gap-1">
                    <span className="font-bold text-primary-color text-sm">{item.price}</span>
                    <button className="text-secondary-color flex items-center gap-1 text-xs font-bold border-none" style={{background: 'none', padding: 0}}>
                       <MapPin size={12} /> {item.location}
                    </button>
                 </div>
             </div>
           ))
         )}
      </div>

      <div className="mock-map-view mt-6 glass-panel p-6 flex flex-col items-center justify-center animate-fade-in text-center" style={{borderRadius: 'var(--radius-md)'}}>
         <MapPin size={48} className="text-muted mb-4 opacity-50" />
         <h3 className="font-bold">Xaritadan qidirish</h3>
         <p className="text-muted text-sm mt-2">Premium: Mahsulotlar qayerda ekanligini xaritadan ko'rish funksiyasi.</p>
         <button className="btn-primary mt-4"><Crown size={16} /> Premium Xaritani Ochish</button>
      </div>

    </div>
  );
};

export default Market;
