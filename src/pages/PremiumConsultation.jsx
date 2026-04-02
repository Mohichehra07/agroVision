import React from 'react';
import { Crown, CheckCircle } from 'lucide-react';

const PremiumConsultation = () => {
   return (
      <div className="flex flex-col items-center justify-center p-4 text-center h-full pt-10 animate-fade-in">
         <Crown size={80} className="text-accent-color mb-6 animate-pulse-glow" style={{borderRadius: '50%'}} />
         <h1 className="text-3xl font-bold mb-4">Premium Konsultant</h1>
         <p className="text-muted mb-8 max-w-md">Premium obunasi orqali AgroVision AI bilan cheksiz eksklyuziv suhbatlar hamda kasalliklarni skanerlash xizmatlaridan foydalaning!</p>

         <div className="card w-full max-w-md text-left mb-8">
            <h3 className="font-bold mb-4 pb-2" style={{borderBottom: '1px solid var(--border-color)'}}>Premium imkoniyatlar:</h3>
            <div className="flex flex-col gap-4 mt-4">
               <div className="flex items-center gap-2 text-sm"><CheckCircle size={16} className="text-primary-color" /> Barcha o'simliklarni sun'iy intellekt orqali skanerlash</div>
               <div className="flex items-center gap-2 text-sm"><CheckCircle size={16} className="text-primary-color" /> Xaritadan mahsulotlarni izlash</div>
               <div className="flex items-center gap-2 text-sm"><CheckCircle size={16} className="text-primary-color" /> Marketda o'z dorilari va ekinlarini sotish (Sotuvchi bo'lish)</div>
               <div className="flex items-center gap-2 text-sm"><CheckCircle size={16} className="text-primary-color" /> Offline holatda ham ishlashni davom ettirish</div>
            </div>
         </div>

         <button className="btn-primary w-full max-w-md p-4 text-lg shadow-lg justify-center mt-2">
            Hozir ulanish (99,000 so'm/oy)
         </button>
      </div>
   );
}

export default PremiumConsultation;
