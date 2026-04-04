import React, { useState } from 'react';
import { HelpCircle, ThumbsUp, ThumbsDown } from 'lucide-react';

const ExpertQnA = () => {
   const [questions, setQuestions] = useState([
     {
       id: 1, 
       user: "Azizbek", 
       question: "Shaftoli daraxti barglari burishib qolyapti. Bu qanday kasallik?",
       expert: "Agronom M. Karimova",
       answer: "Uzilgan barglarni yo'q qiling va 'Skor' yoki 'Xorus' preparati bilan ishlov bering. Bu jingalaklik (Taphrina deformans) kasalligidir.",
       likes: 12,
       dislikes: 0
     },
     {
       id: 2, 
       user: "Otabek", 
       question: "Qulupnay hosildorligini oshirish uchun qanday o'g'it berish kerak?",
       expert: "Fermer D. Tursunov",
       answer: "Gullashdan oldin kaliy va fosforli o'g'itlar berish yaxshi natija beradi.",
       likes: 8,
       dislikes: 1
     }
   ]);
   const [input, setInput] = useState("");
   const [userVotes, setUserVotes] = useState({});

   const handleVote = (id, type) => {
       const currentVote = userVotes[id];
       
       if (currentVote === type) {
          // Undo vote
          setUserVotes({...userVotes, [id]: null});
          setQuestions(questions.map(q => q.id === id ? { ...q, [type + 's']: q[type + 's'] - 1 } : q));
       } else {
          // Switch or new vote
          setUserVotes({...userVotes, [id]: type});
          setQuestions(questions.map(q => {
             if (q.id === id) {
                const newQ = { ...q, [type + 's']: q[type + 's'] + 1 };
                if (currentVote) {
                   newQ[currentVote + 's'] = newQ[currentVote + 's'] - 1;
                }
                return newQ;
             }
             return q;
          }));
       }
   };

   const submitQuestion = () => {
      if (!input.trim()) return;
      const newQ = {
         id: Date.now(),
         user: "Siz (Fermer)",
         question: input,
         expert: "Kutilmoqda...",
         answer: "Ekspertlarimiz yaqin orada savolingizga javob berishadi.",
         likes: 0,
         dislikes: 0
      };
      setQuestions([newQ, ...questions]);
      setInput("");
   };

   return (
     <div className="flex flex-col h-full animate-fade-in relative">
         <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold">Ekspertlar bilan Q&A</h1>
         </div>
         
         <div className="glass-panel p-4 mb-4">
             <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><HelpCircle size={20} className="text-secondary-color" /> Savol yo'llash</h3>
             <textarea 
                className="w-full p-3 rounded-md bg-transparent border border-color text-primary focus:border-primary outline-none" 
                rows="3" placeholder="Savolingizni yozing..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                style={{borderColor: 'var(--border-color)', color: 'var(--text-primary)'}}>
             </textarea>
             <button className="btn-primary mt-3 w-full justify-center md:w-auto" onClick={submitQuestion}>Yuborish</button>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-20">
            {questions.map(q => (
               <div key={q.id} className="card flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                       <span className="font-bold text-primary-color">{q.user}</span>
                       <span className="text-muted text-sm">so'radi:</span>
                    </div>
                    <p className="font-bold mb-4 line-clamp-3">{q.question}</p>
                    
                    <div className="expert-answer p-3 rounded-md mt-2" style={{backgroundColor: 'var(--bg-tertiary)', borderLeft: '4px solid var(--accent-color)'}}>
                       <div className="flex items-center gap-2 mb-2">
                          <span className="font-bold text-sm text-accent-color">{q.expert} javobi:</span>
                       </div>
                       <p className="text-secondary text-sm">{q.answer}</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-end gap-3 mt-4 text-muted text-sm" style={{borderColor: 'var(--border-color)', borderTop: '1px solid var(--border-color)', paddingTop: '1rem'}}>
                     <button 
                         className="flex items-center gap-2 transition p-2 rounded-md" 
                         style={{
                             background: userVotes[q.id] === 'like' ? 'rgba(16, 185, 129, 0.15)' : 'none', 
                             color: userVotes[q.id] === 'like' ? 'var(--primary-color)' : 'var(--text-primary)',
                             border: 'none', cursor: 'pointer'
                         }} 
                         onClick={() => handleVote(q.id, 'like')}>
                        <ThumbsUp size={18} fill={userVotes[q.id] === 'like' ? 'currentColor' : 'none'} /> 
                        <span className="font-bold">{q.likes}</span>
                     </button>
                     <button 
                         className="flex items-center gap-2 transition p-2 rounded-md" 
                         style={{
                             background: userVotes[q.id] === 'dislike' ? 'rgba(239, 68, 68, 0.15)' : 'none', 
                             color: userVotes[q.id] === 'dislike' ? '#ef4444' : '#ef4444',
                             border: 'none', cursor: 'pointer'
                         }} 
                         onClick={() => handleVote(q.id, 'dislike')}>
                        <ThumbsDown size={18} fill={userVotes[q.id] === 'dislike' ? 'currentColor' : 'none'} /> 
                        <span className="font-bold">{q.dislikes}</span>
                     </button>
                  </div>
               </div>
            ))}
         </div>
     </div>
   );
};

export default ExpertQnA;
