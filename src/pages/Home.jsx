import React from 'react';
import { Sun, CloudRain, Wind, ShieldCheck, ArrowRight } from 'lucide-react';
import './Home.css';

const Home = () => {
  const experiencedFarmers = [
    {
      id: 1,
      name: "Tohir Qosimov",
      experience: "15 yillik tajriba",
      disease: "Pomidor fitoftorozi",
      tip: "Ekinlarni erta tongda sug'orish fitoftoroz tarqalishini 40% ga kamaytiradi. Tomchilatib sug'orish tavsiya qilinadi.",
      imageUrl: "https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
      id: 2,
      name: "G'anisher Ota",
      experience: "25 yillik tajriba",
      disease: "G'o'za qurti",
      tip: "Xlorpirifos 48% li dori bilan birgalikda trixogramma tarqatish yaxshi samara beradi.",
      imageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=200&h=200"
    }
  ];

  return (
    <div className="home-container">
      {/* Weather Section */}
      <section className="weather-section mb-6">
        <div className="flex justify-between items-center mb-4">
           <h2 className="text-xl font-bold">Ob-havo (Toshkent s.)</h2>
           <button className="text-primary text-sm font-bold flex items-center gap-2">Batafsil <ArrowRight size={16} /></button>
        </div>
        
        <div className="weather-card glass-panel flex justify-between items-center">
           <div className="weather-info flex items-center gap-4">
              <Sun size={48} className="text-accent-color animate-pulse-glow" style={{borderRadius: '50%'}} />
              <div>
                 <h1 className="text-3xl font-bold">28°C</h1>
                 <p className="text-muted">Quyoshli, ochiq havo</p>
              </div>
           </div>
           
           <div className="weather-details flex gap-6 hidden-mobile">
              <div className="detail-item flex flex-col items-center">
                 <Wind size={24} style={{color: 'var(--secondary-color)'}} />
                 <span className="font-bold mt-2">12 km/s</span>
                 <span className="text-muted text-sm">Shamol</span>
              </div>
              <div className="detail-item flex flex-col items-center">
                 <CloudRain size={24} style={{color: 'var(--primary-color)'}} />
                 <span className="font-bold mt-2">10%</span>
                 <span className="text-muted text-sm">Yog'ingarchilik</span>
              </div>
           </div>
        </div>
      </section>
      
      {/* Farmers Tips Section */}
      <section className="tips-section mb-6">
         <div className="flex justify-between items-center mb-4">
           <h2 className="text-xl font-bold">Tajribali dehqonlardan maslahatlar</h2>
        </div>
        
        <div className="tips-grid grid grid-cols-1 md:grid-cols-2 gap-4">
           {experiencedFarmers.map((farmer, index) => (
             <div key={farmer.id} className={`tip-card card animate-fade-in animate-delay-${index + 1}`}>
                <div className="farmer-profile flex items-center gap-4 mb-4">
                   <img src={farmer.imageUrl} alt={farmer.name} className="farmer-img" />
                   <div>
                      <h3 className="font-bold text-lg">{farmer.name}</h3>
                      <p className="text-primary text-sm font-bold flex items-center gap-1">
                        <ShieldCheck size={14} /> {farmer.experience}
                      </p>
                   </div>
                </div>
                <div className="tip-content">
                   <div className="badge mb-2">{farmer.disease} bo'yicha</div>
                   <p className="tip-text">"{farmer.tip}"</p>
                </div>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
