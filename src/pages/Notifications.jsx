import React from 'react';
import { Bell, CloudRain, ShieldAlert, CheckCircle } from 'lucide-react';

const Notifications = () => {
    return (
        <div className="flex flex-col h-full animate-fade-in relative container mx-auto p-4 max-w-lg">
            <h1 className="text-2xl font-bold mb-6 mt-4 flex items-center gap-2">
                <Bell size={24} className="text-primary-color" /> Bildirishnomalar
            </h1>

            <div className="flex flex-col gap-4">
                <div className="p-4 rounded-lg flex gap-4 border animate-fade-in" style={{backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)'}}>
                    <div className="p-2 bg-blue-50 text-blue-500 rounded-full h-min">
                        <CloudRain size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold">Ob-havo ogohlantirishi</h3>
                        <p className="text-sm text-secondary mt-1">Ertaga sizning hududingizda kuchli yog'ingarchilik kutilmoqda. Issiqxonalarni yopib qo'yishni maslahat beramiz.</p>
                        <span className="text-xs text-muted mt-2 block">10 daqiqa oldin</span>
                    </div>
                </div>

                <div className="p-4 rounded-lg flex gap-4 border animate-fade-in animate-delay-1" style={{backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)'}}>
                    <div className="p-2 bg-red-50 text-red-500 rounded-full h-min">
                        <ShieldAlert size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold">Kasallik xavfi (Shaftoli)</h3>
                        <p className="text-sm text-secondary mt-1">Hududingizdagi 15 ta fermada Taphrina deformans tarqaldi. Profilaktika uchun Skor ishlating.</p>
                        <span className="text-xs text-muted mt-2 block">Kecha, 14:30</span>
                    </div>
                </div>

                <div className="p-4 rounded-lg flex gap-4 border opacity-75 animate-fade-in animate-delay-2" style={{backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)'}}>
                    <div className="p-2 bg-green-50 text-green-500 rounded-full h-min">
                        <CheckCircle size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold">Tizim yangilanishi</h3>
                        <p className="text-sm text-secondary mt-1">Skaner funksiyasi Market bilan to'liq integratsiya qilindi. Endi dori vositalarini to'g'ridan to'g'ri sotib olishingiz mumkin.</p>
                        <span className="text-xs text-muted mt-2 block">2 kun oldin</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Notifications;
