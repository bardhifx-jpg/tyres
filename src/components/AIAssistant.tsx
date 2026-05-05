import { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { MessageSquareText, X, Send, HeadphonesIcon, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../firebase';

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY });

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'model', content: string}[]>([
    { role: 'model', content: 'Përshëndetje! Welcome to Premium Tires. A keni ndonjë pyetje rreth gomave apo dëshironi të lidheni me një agjent live?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const [hasEnded, setHasEnded] = useState(false);
  const [ratingSubmitted, setRatingSubmitted] = useState(false);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const [chatId, setChatId] = useState<string | null>(null);

  const startLiveChat = async () => {
    setLoading(true);
    try {
      const docRef = await addDoc(collection(db, 'chatRequests'), {
        message: 'Një vizitor i ri dëshiron të bisedojë(Live)',
        status: 'pending',
        createdAt: Date.now(),
        messages: [{ role: 'system', content: 'Kërkesa u pranua. Agjenti do të përgjigjet këtu shumë shpejt.' }]
      });
      setChatId(docRef.id);
      setMessages(prev => [...prev, { role: 'model', content: '📞 **Lidhur me serverin e Agjentëve Live.** Ju lutem prisni përgjigjen ose shkruani mesazhin tuaj të parë.' }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'model', content: '❌ Gabim teknike.' }]);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!chatId) return;
    import('firebase/firestore').then(({ doc, onSnapshot }) => {
      const unsub = onSnapshot(doc(db, 'chatRequests', chatId), (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          if (data.messages && data.messages.length > 0) {
            setMessages(prev => {
              const prevContent = new Set(prev.map(p => p.content));
              const newMsgs = [...prev];
              data.messages.forEach((m: any) => {
                const marker = `🧑‍💼 **Agjenti:** ${m.content}`;
                if (m.role === 'admin' && !prevContent.has(marker)) {
                  newMsgs.push({ role: 'model', content: marker });
                  prevContent.add(marker);
                }
              });
              return newMsgs;
            });
          }
        } else {
          setHasEnded(true);
          setMessages(prev => {
            if (prev[prev.length - 1]?.content.includes('Biseda u mbyll nga agjenti')) return prev;
            return [...prev, { role: 'model', content: '🔴 **Biseda u mbyll nga agjenti.**' }];
          });
          setChatId(null);
        }
      });
      return unsub;
    });
  }, [chatId]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    if (chatId) {
       try {
         const { doc, updateDoc, arrayUnion } = await import('firebase/firestore');
         await updateDoc(doc(db, 'chatRequests', chatId), {
           messages: arrayUnion({ role: 'user', content: userMsg, timestamp: Date.now() })
         });
       } catch (e) {}
       setLoading(false);
       return;
    }

    try {
      const history = messages.map(m => ({ 
        role: m.role === 'model' ? 'model' : 'user', 
        parts: [{ text: m.content }] 
      }));
      
      const response = await ai.chats.sendMessage({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: 'You are an AI assistant for a premium tire e-commerce website in Kosovo. Your job is to help users find tires, explain different brands. Be concise. If they ask for human support, tell them to use the Live Agent button.',
        },
        messages: [...history, { role: 'user', parts: [{ text: userMsg }]} ]
      });
      
      if (response.text) {
         setMessages(prev => [...prev, { role: 'model', content: response.text }]);
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'model', content: 'Pati një problem. Ju lutem provoni përsëri.' }]);
    }
    setLoading(false);
  };

  const handleLiveAgent = async () => {
    setLoading(true);
    try {
      await addDoc(collection(db, 'chatRequests'), {
        message: 'Një vizitor kërkon asistencë nga Agjenti Live! (Kërkesë nga Chatboti)',
        status: 'pending',
        createdAt: Date.now()
      });
      setMessages(prev => [...prev, { role: 'model', content: '📞 **Kërkesa u dërgua!** Një nga agjentët tanë u lajmërua dhe do t\'ju përgjigjet shumë shpejt. Mund të na kontaktoni edhe direkt në telefon.' }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'model', content: '❌ Pati një problem teknike gjatë lidhjes me serverin.' }]);
    }
    setLoading(false);
  };

  const submitRating = async (stars: number) => {
    setRatingSubmitted(true);
    setHasEnded(false);
    setMessages(prev => [...prev, { role: 'model', content: `✅ Faleminderit! Vlerësimi juaj me **${stars} yje** u dërgua me sukses.` }]);
    try {
      await addDoc(collection(db, 'reviews'), {
        stars,
        date: Date.now(),
        source: 'Live Chat',
      });
    } catch (e) {}
  };

  return (
    <>
      <button 
        onClick={() => setOpen(true)}
        className={`fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-red-600 to-red-800 text-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.5)] transition-transform hover:scale-110 z-50 ${open ? 'scale-0' : 'scale-100'}`}
      >
        <MessageSquareText size={28} />
        <span className="absolute top-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-zinc-950 rounded-full animate-pulse"></span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed bottom-6 right-6 w-[360px] sm:w-[420px] h-[600px] bg-zinc-950/95 backdrop-blur-2xl border border-white/10 shadow-2xl flex flex-col z-50 overflow-hidden rounded-t-2xl rounded-bl-2xl rounded-br-sm"
          >
            <div className="bg-gradient-to-b from-red-950/50 to-transparent border-b border-red-500/20 p-5 flex justify-between items-center shadow-md">
              <div>
                <h3 className="font-black text-white uppercase tracking-wider text-base flex items-center gap-3">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  </span>
                  AI / Live Support
                </h3>
                <p className="text-[10px] text-zinc-400 font-medium uppercase tracking-widest mt-1">Sistemi Inteligjent | Premium Tires</p>
              </div>
              <button onClick={() => setOpen(false)} className="text-zinc-500 hover:text-white transition-colors bg-white/5 rounded-full p-2">
                <X size={18} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-5 space-y-5" ref={scrollRef}>
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 text-sm shadow-lg ${m.role === 'user' ? 'bg-red-600 text-white rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl font-medium' : 'bg-zinc-900 border border-white/10 rounded-tr-2xl rounded-br-2xl rounded-bl-2xl'}`}>
                    <div className="markdown-body prose prose-invert prose-sm">
                      <Markdown>{m.content}</Markdown>
                    </div>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-zinc-900 border border-white/5 px-4 py-3 rounded-2xl flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              )}
              {hasEnded && !ratingSubmitted && (
                <div className="bg-zinc-900 border border-white/10 p-5 rounded-2xl w-full text-center">
                  <h4 className="text-white text-sm font-bold mb-3">Na vlerësoni shërbimin</h4>
                  <div className="flex justify-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => submitRating(star)}
                        className="text-zinc-500 hover:text-yellow-400 transition-colors"
                      >
                        <Star size={24} className="fill-current" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="bg-zinc-950 p-4 border-t border-white/10">
              <button 
                onClick={startLiveChat}
                disabled={!!chatId}
                className="w-full mb-3 flex items-center justify-center gap-2 bg-zinc-900 border border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider disabled:opacity-50"
              >
                <HeadphonesIcon size={14} /> {chatId ? 'Live Chat Aktiv' : 'Kërko Agjent Live'}
              </button>
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSend()}
                  placeholder="Shkruaj pyetjen tuaj..."
                  className="w-full bg-zinc-900/80 border border-white/10 rounded-full pl-5 pr-12 py-3.5 text-sm focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 transition-all"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim() || loading}
                  className="absolute right-2 bg-white text-black w-10 h-10 rounded-full disabled:opacity-50 hover:bg-zinc-200 transition-colors flex items-center justify-center"
                >
                  <Send size={16} className="ml-1" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
