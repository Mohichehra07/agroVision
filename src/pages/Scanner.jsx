import React, { useState } from 'react';
import { Camera, Upload, AlertTriangle, ArrowRight, ShieldCheck, Search } from 'lucide-react';

const Scanner = () => {
   const [scanning, setScanning] = useState(false);
   const [result, setResult] = useState(false);

   const mockScan = () => {
      setScanning(true);
      setTimeout(() => {
         setScanning(false);
         setResult(true);
      }, 2000);
   };

   return (
      <div className="flex flex-col h-full animate-fade-in relative">
         <h1 className="text-2xl font-bold mb-2">Sun'iy Intellekt Skaneri</h1>
         <p className="text-muted mb-6 text-sm">O'simlikdagi kasallikni aniqlash uchun rasmini yuklang yoku suratga oling. (Premium)</p>

         {!result ? (
            <div className="flex flex-col items-center justify-center p-8 glass-panel rounded-lg mt-4 border-dashed border-2 border-primary-color relative overflow-hidden" style={{minHeight: '300px', borderColor: 'var(--primary-color)'}}>
               {scanning ? (
                  <div className="flex flex-col items-center text-primary-color">
                     <Search size={48} className="animate-pulse-glow" style={{animationDuration: '1s'}} />
                     <p className="mt-4 font-bold">Rasm tahlil qilinmoqda...</p>
                  </div>
               ) : (
                  <>
                     <Camera size={48} className="text-muted mb-4" />
                     <h3 className="font-bold text-lg mb-2">Rasmga olish</h3>
                     <p className="text-muted text-sm text-center mb-6">O'simlikning kasallangan qismini yorug' joyda suratga oling.</p>
                     
                     <div className="flex gap-4">
                        <button className="btn-primary" onClick={mockScan}><Camera size={18} /> Kamera</button>
                        <button className="btn-secondary flex items-center gap-2" onClick={mockScan}><Upload size={18} /> Yuklash</button>
                     </div>
                  </>
               )}
            </div>
         ) : (
            <div className="scan-result flex flex-col gap-4">
               <div className="card border-l-4 border-l-error" style={{borderLeft: '4px solid #ef4444'}}>
                  <div className="flex items-center gap-2 mb-2" style={{color: '#ef4444'}}>
                     <AlertTriangle size={24} /> <span className="font-bold text-lg">Kasallik aniklandi!</span>
                  </div>
                  <h3 className="font-bold text-xl mb-2">Unshudring (Oidium)</h3>
                  <p className="text-secondary text-sm" style={{lineHeight: '1.5'}}>Barglar sirtida oqish, unsimon g'ubor paydo bo'lishi bilan xarakterlanadi. Keyinchalik barglar qurib, to'kiladi.</p>
               </div>

               <div className="card mt-4">
                  <h3 className="font-bold flex items-center gap-2 mb-4 text-primary-color"><ShieldCheck size={20} /> Mahalliylashtirilgan maslahat</h3>
                  <p className="text-sm text-secondary mb-4">Kasallikka qarshi Topaz 100 E.K yoki Tiovit Jet dorilarini ishlatish tavsiya qilinadi.</p>
                  
                  <div className="p-3 rounded-md" style={{backgroundColor: 'var(--bg-tertiary)'}}>
                     <p className="font-bold mb-2">Marketda mavjud dorilar:</p>
                     <div className="flex justify-between items-center bg-white p-2 rounded border mt-2" style={{borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)'}}>
                        <div>
                           <p className="font-bold">Topaz 100 E.K</p>
                           <p className="text-xs text-muted">25 000 so'm / Qibray</p>
                        </div>
                        <button className="btn-primary" style={{padding: '0.4rem 0.8rem', fontSize: '0.8rem'}}>Sotib olish</button>
                     </div>
                  </div>
               </div>

               <button className="btn-secondary w-full mt-4" onClick={() => setResult(false)}>Qaytadan skanerlash</button>
            </div>
         )}
      </div>
   );
};

export default Scanner;
