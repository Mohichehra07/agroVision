import React, { useState, useRef } from 'react';
import { Camera, Upload, AlertTriangle, ArrowRight, ShieldCheck, Search, Image as ImageIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Scanner = () => {
   const [scanning, setScanning] = useState(false);
   const [scanProgressText, setScanProgressText] = useState('');
   const [result, setResult] = useState(false);
   const [imagePreview, setImagePreview] = useState(null);
   const navigate = useNavigate();
   
   const fileInputRefUpload = useRef(null);
   const fileInputRefCamera = useRef(null);

   const startScanSequence = (imageUrl) => {
      setImagePreview(imageUrl);
      setScanning(true);
      setScanProgressText('Rasm yuklanmoqda...');
      
      setTimeout(() => {
         setScanProgressText('Kasallik belgilari analiz qilinmoqda...');
      }, 1500);

      setTimeout(() => {
         setScanProgressText('Ma\'lumotlar bazasi bilan solishtirilmoqda...');
      }, 3000);

      setTimeout(() => {
         setScanning(false);
         setResult(true);
      }, 4500);
   };

   const handleFileChange = (e) => {
      const file = e.target.files[0];
      if (file) {
         const reader = new FileReader();
         reader.onloadend = () => {
             startScanSequence(reader.result);
         };
         reader.readAsDataURL(file);
      }
   };

   const resetScan = () => {
      setResult(false);
      setImagePreview(null);
      setScanning(false);
   };

   return (
      <div className="flex flex-col h-full animate-fade-in relative">
         <h1 className="text-2xl font-bold mb-2">Sun'iy Intellekt Skaneri</h1>
         <p className="text-muted mb-6 text-sm">O'simlikdagi kasallikni aniqlash uchun rasmini yuklang yoki suratga oling. (Premium)</p>

         {!result ? (
            <div className="flex flex-col items-center justify-center p-8 glass-panel rounded-lg mt-4 border-dashed border-2 border-primary-color relative overflow-hidden" style={{minHeight: '350px', borderColor: 'var(--primary-color)'}}>
               
               {/* Hidden File Inputs */}
               <input type="file" accept="image/*" ref={fileInputRefUpload} style={{display: 'none'}} onChange={handleFileChange} />
               <input type="file" accept="image/*" capture="environment" ref={fileInputRefCamera} style={{display: 'none'}} onChange={handleFileChange} />

               {scanning ? (
                  <div className="flex flex-col items-center w-full h-full justify-center">
                     <div className="relative w-48 h-48 sm:w-64 sm:h-64 rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center mb-6 shadow-md border-2 border-primary-color" style={{borderColor: 'rgba(16, 185, 129, 0.3)'}}>
                         {imagePreview ? (
                            <img src={imagePreview} alt="Skan qilinayotgan rasm" className="w-full h-full object-cover" />
                         ) : (
                            <ImageIcon size={64} className="text-gray-300 opacity-50" />
                         )}
                         {/* Laser scanning line */}
                         <div className="scanner-laser"></div>
                     </div>
                     <Search size={40} className="text-primary-color animate-pulse-glow" style={{animationDuration: '1.5s'}} />
                     <p className="mt-4 font-bold text-primary-color text-center animate-fade-in">{scanProgressText}</p>
                  </div>
               ) : (
                  <>
                     <div className="bg-primary-color bg-opacity-10 p-6 rounded-full mb-4" style={{backgroundColor: 'rgba(16, 185, 129, 0.1)'}}>
                        <Camera size={48} className="text-primary-color" />
                     </div>
                     <h3 className="font-bold text-xl mb-2">Rasmga olish</h3>
                     <p className="text-muted text-sm text-center mb-6 max-w-sm">O'simlikning kasallangan yoki shubhali qismini yorug' joyda, aniq qilib suratga oling. Xotiradagi rasmni ham yuklash mumkin.</p>
                     
                     <div className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-xs">
                        <button className="btn-primary flex-1" onClick={() => fileInputRefCamera.current.click()}><Camera size={18} /> Kamera</button>
                        <button className="btn-secondary flex items-center justify-center gap-2 flex-1" onClick={() => fileInputRefUpload.current.click()}><Upload size={18} /> Yuklash</button>
                     </div>
                  </>
               )}
            </div>
         ) : (
            <div className="scan-result flex flex-col gap-4 animate-fade-in">
               <div className="card border-l-4" style={{borderLeft: '4px solid #ef4444'}}>
                  <div className="flex items-center gap-2 mb-2" style={{color: '#ef4444'}}>
                     <AlertTriangle size={24} /> <span className="font-bold text-lg">Kasallik aniklandi (94.2%)</span>
                  </div>
                  <h3 className="font-bold text-xl mb-2">Unshudring (Oidium)</h3>
                  {imagePreview && (
                      <div className="mb-4">
                          <img src={imagePreview} alt="Natija rasm" className="w-full h-32 object-cover rounded-md border border-color" style={{borderColor: 'var(--border-color)'}} />
                      </div>
                  )}
                  <div className="text-secondary text-sm space-y-2">
                     <p>Barglar, novdalar va mevalar sirtida oqish yoki kulrang, unsimon g'ubor paydo bo'lishi bilan xarakterlanadi.</p>
                     <p>Kasallik ayniqsa xavo harorati 20-25°C va namlik yuqori bo'lgan paytda tez tarqaladi. Keyinchalik barglar sarg'ayib, qurib, to'kilib ketadi.</p>
                  </div>
               </div>

               <div className="card mt-2">
                  <h3 className="font-bold flex items-center gap-2 mb-4 text-primary-color"><ShieldCheck size={20} /> Mahalliylashtirilgan yechimlar</h3>
                  <p className="text-sm text-secondary mb-4">Sizning hududingiz (Toshkent viloyati) iqlimini hisobga olgan holda qo'yidagilarni zudlik bilan amalga oshirish tavsiya qilinadi:</p>
                  <ul className="list-disc list-inside text-sm text-secondary mb-4 space-y-1 ml-2">
                     <li>Kasallangan barg va novdalarni kesib tashlang va yoqing.</li>
                     <li>Sug'orish rejimini tartibga soling.</li>
                     <li>Kasallikka qarshi samarali fungitsidlardan birini ishlating (10L suvga 2ml).</li>
                  </ul>
                  
                  <div className="p-4 rounded-lg border mt-2" style={{backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)'}}>
                     <p className="font-bold mb-3 flex justify-between items-center text-sm">
                        <span>Marketda mavjud dori vositalari:</span>
                        <span className="text-xs text-muted font-normal">Toshkent, Qibray hududi</span>
                     </p>
                     <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-3 rounded-md border shadow-sm gap-3 transition-all hover:shadow-md cursor-pointer" style={{borderColor: 'var(--border-color)'}} onClick={() => navigate('/market')}>
                        <div className="flex items-center gap-3 text-left">
                           <div className="text-3xl bg-green-50 p-2 rounded-md" style={{backgroundColor: '#f0fdf4'}}>🌿</div>
                           <div>
                              <p className="font-bold text-primary-color">Tiovit Jet</p>
                              <p className="text-xs text-muted">Kasallikni to'xtatuvchi faol element</p>
                              <p className="text-sm font-bold mt-1">15 000 so'm <span className="text-xs font-normal text-muted">/ qadoq</span></p>
                           </div>
                        </div>
                        <button className="btn-primary w-full sm:w-auto mt-2 sm:mt-0" style={{padding: '0.6rem 1rem', fontSize: '0.85rem', width: '100%', justifyContent: 'center'}} onClick={(e) => {
                           e.stopPropagation();
                           navigate('/market');
                        }}>
                           Marketdan ko'rish <ArrowRight size={14} className="ml-1" />
                        </button>
                     </div>
                  </div>
               </div>

               <button className="btn-secondary w-full mt-4" onClick={resetScan}>Qaytadan skanerlash</button>
            </div>
         )}
      </div>
   );
};

export default Scanner;
