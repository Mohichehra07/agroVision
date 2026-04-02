import React, { useState } from 'react';
import { Send, Bot, Sparkles, Loader2 } from 'lucide-react';
import './ChatAI.css';

const ChatAI = () => {
  const [messages, setMessages] = useState([
    { id: 1, type: 'ai', text: "Assalomu alaykum! Men AgroVision sun'iy intellektiman. Sizga qanday yordam bera olaman?" },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;
    
    // Add User Message
    const newMessages = [...messages, { id: Date.now(), type: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);
    
    const isGreeting = input.toLowerCase().includes('salom');
    const isWeather = input.toLowerCase().includes('ob-havo') || input.toLowerCase().includes('havo');
    const isTomato = input.toLowerCase().includes('pomidor') || input.toLowerCase().includes('fitoftoroz');
    const isApple = input.toLowerCase().includes('olma');
    
    // Mock AI response
    setTimeout(() => {
      let replyText = "Kechirasiz, aniq maslahat uchun rasmini skanerlang yoki to'liq yozing. Kasallikka shubhangiz bo'lsa Premium Skaner bo'limidan foydalaning.";
      
      if (isGreeting) replyText = "Va alaykum assalom! Xush kelibsiz. Ekiningiz haqida savolingiz bormi?";
      else if (isWeather) replyText = "Bugun havo harorati issiq bo'lishi kutilmoqda. Namlik 10%. Ekinlarni tongda sug'orish tavsiya qilinadi.";
      else if (isTomato) replyText = "Pomidor fitoftorozining oldini olish uchun namlikni nazorat qilish muhim. Market bo'limimizda Fitosporin-M deb nomlangan dorimiz ham bor.";
      else if (isApple) replyText = "Olma daraxtini turli zararkunandalardan asrash uchun bahorda 'Skor' yoki 'Xorus' preparatlari bilan ishlov berish tavsiya qilinadi.";
      else if (input.length > 5) replyText = `Tushunarli, "${input}" so'rovi bo'yicha bazada qidirdim. Agar o'simlik bo'lsa profilaktika ko'rsatmalariga amal qiling.`;

      setMessages(msgs => [...msgs, { id: Date.now() + 1, type: 'ai', text: replyText }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="chat-container">
       <div className="chat-header">
           <div className="flex items-center gap-3">
              <div className="bot-avatar glass-panel">
                 <Bot size={24} className="text-primary-color" />
              </div>
              <div>
                 <h2 className="font-bold text-lg">AgroVision AI</h2>
                 <p className="text-xs text-primary-color flex items-center gap-1"><Sparkles size={12} /> Onlayn</p>
              </div>
           </div>
       </div>

       <div className="chat-messages p-2">
          {messages.map(msg => (
             <div key={msg.id} className={`message-wrapper ${msg.type}`}>
                 <div className="message-bubble">
                    <p>{msg.text}</p>
                 </div>
             </div>
          ))}
          {isTyping && (
             <div className="message-wrapper ai animate-fade-in">
                 <div className="message-bubble flex items-center gap-2">
                    <div className="animate-spin text-primary-color"><Loader2 size={16} /></div>
                    <span className="text-sm text-muted">yozmoqda...</span>
                 </div>
             </div>
          )}
       </div>

       <div className="chat-input-wrapper glass-panel">
          <form onSubmit={handleSend} className="chat-form">
              <input 
                 type="text" 
                 placeholder="Xabaringizni yozing (masalan, 'salom' yoki 'pomidor')..." 
                 value={input}
                 onChange={(e) => setInput(e.target.value)}
                 className="chat-input"
                 disabled={isTyping}
              />
              <button type="submit" className="send-btn" disabled={isTyping}>
                 <Send size={20} />
              </button>
          </form>
       </div>
    </div>
  );
};

export default ChatAI;
