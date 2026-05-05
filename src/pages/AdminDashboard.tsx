import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router';
import { collection, onSnapshot, query, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';
import { Trash2, MessageCircleQuestion, PackageOpen, LayoutDashboard, Store, Plus, CheckCircle2, Columns } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import CMSManager from '../components/admin/CMSManager';

export default function AdminDashboard() {
  const { isAdmin, loading } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('products');
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [items, setItems] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [chatRequests, setChatRequests] = useState<any[]>([]);
  const [successMsg, setSuccessMsg] = useState('');

  // Form states
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [brand, setBrand] = useState('');
  const [size, setSize] = useState('');
  const [season, setSeason] = useState('');
  const [sellerName, setSellerName] = useState('');
  const [sellerPhone, setSellerPhone] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setIsUploading(true);
      try {
        const { compressImage } = await import('../lib/imageUtils');
        const base64 = await compressImage(e.target.files[0]);
        setImageUrl(base64);
      } catch (err) {
        alert('Gabim gjatë ngarkimit të fotos.');
      } finally {
        setIsUploading(false);
      }
    }
  };

  useEffect(() => {
    if (!loading && !isAdmin) {
      navigate('/admin/login');
    }
  }, [isAdmin, loading, navigate]);

  useEffect(() => {
    if (!isAdmin) return;
    
    const colName = activeTab === 'marketplace' ? 'marketplace' : 'products';
    const q = query(collection(db, colName));
    const unsubscribe = onSnapshot(q, (snap) => setItems(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
    return unsubscribe;
  }, [activeTab, isAdmin]);

  useEffect(() => {
    if (!isAdmin) return;
    const q = query(collection(db, 'orders'));
    const unsubscribe = onSnapshot(q, (snap) => setOrders(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
    return unsubscribe;
  }, [isAdmin]);

  useEffect(() => {
    if (!isAdmin) return;
    const q = query(collection(db, 'chatRequests'));
    const unsubscribe = onSnapshot(q, (snap) => setChatRequests(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
    return unsubscribe;
  }, [isAdmin]);

  if (loading) return <div className="h-screen w-full flex items-center justify-center bg-[#030303] text-red-500 font-bold uppercase tracking-widest"><span className="animate-pulse">Sistemi po hapet...</span></div>;
  if (!isAdmin) return null;

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (activeTab === 'products') {
        await addDoc(collection(db, 'products'), { title, price: parseFloat(price), brand, size, season, imageUrl, createdAt: Date.now() });
      } else if (activeTab === 'marketplace') {
        await addDoc(collection(db, 'marketplace'), { title, price: parseFloat(price), sellerName, sellerPhone, size, brand, imageUrl, createdAt: Date.now() });
      }
      setSuccessMsg('Krijuar me sukses!');
      setTimeout(() => setSuccessMsg(''), 3000);
      setTitle(''); setPrice(''); setBrand(''); setSize(''); setSeason(''); setSellerName(''); setSellerPhone(''); setImageUrl('');
    } catch (err) { alert('Error creating item'); }
  };

  const handleDelete = async (id: string, customCol?: string) => {
    if (customCol !== 'chatRequests' && !confirm('A jeni të sigurt që dëshironi ta fshini?')) return;
    const colName = customCol || (activeTab === 'marketplace' ? 'marketplace' : 'products');
    await deleteDoc(doc(db, colName, id));
  };

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-12 flex flex-col md:flex-row gap-12 text-white bg-[#030303] min-h-[calc(100vh-100px)]">
      {/* Sidebar Admin Menu */}
      <div className="w-full md:w-64 shrink-0 space-y-2">
        <h1 className="text-4xl font-black uppercase tracking-tighter mb-8 text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">ADMINISTRATA</h1>
        
        <button onClick={() => setActiveTab('products')} className={`w-full flex items-center gap-4 px-5 py-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all rounded-sm ${activeTab === 'products' ? 'bg-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.3)]' : 'bg-transparent text-zinc-500 hover:text-white hover:bg-white/5 border border-transparent'}`}>
          <LayoutDashboard size={16}/> Dyqani
        </button>
        <button onClick={() => setActiveTab('marketplace')} className={`w-full flex items-center gap-4 px-5 py-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all rounded-sm ${activeTab === 'marketplace' ? 'bg-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.3)]' : 'bg-transparent text-zinc-500 hover:text-white hover:bg-white/5 border border-transparent'}`}>
          <Store size={16}/> Marketi
        </button>
        <button onClick={() => setActiveTab('orders')} className={`w-full flex items-center justify-between px-5 py-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all rounded-sm ${activeTab === 'orders' ? 'bg-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.3)]' : 'bg-transparent text-zinc-500 hover:text-white hover:bg-white/5 border border-transparent'}`}>
          <div className="flex items-center gap-4"><PackageOpen size={16}/> Porositë</div>
          {orders.length > 0 && <span className="bg-white text-black px-2 py-0.5 rounded-full text-[10px]">{orders.length}</span>}
        </button>
        <button onClick={() => setActiveTab('support')} className={`w-full flex items-center justify-between px-5 py-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all rounded-sm ${activeTab === 'support' ? 'bg-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.3)]' : 'bg-transparent text-zinc-500 hover:text-white hover:bg-white/5 border border-transparent'}`}>
          <div className="flex items-center gap-4"><MessageCircleQuestion size={16}/> Chat Live</div>
          {chatRequests.length > 0 && <span className="bg-red-500 border border-white text-white px-2 py-0.5 rounded-full text-[10px] animate-pulse">{chatRequests.length}</span>}
        </button>
        <button onClick={() => setActiveTab('cms')} className={`w-full flex items-center gap-4 px-5 py-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all rounded-sm ${activeTab === 'cms' ? 'bg-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.3)]' : 'bg-transparent text-zinc-500 hover:text-white hover:bg-white/5 border border-transparent'}`}>
          <Columns size={16}/> Përmbajtja (CMS)
        </button>
      </div>

      <div className="flex-grow">
        <AnimatePresence mode="wait">
          {activeTab === 'cms' ? (
            <motion.div key="cms" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <CMSManager />
            </motion.div>
          ) : activeTab === 'support' ? (
            <motion.div key="support" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
               <h2 className="text-3xl font-black uppercase tracking-tighter mb-8 text-red-500">Kërkesat për Agjent Live</h2>
               <div className="space-y-4">
                 {chatRequests.map(r => (
                   <div key={r.id} className="bg-zinc-900/50 border border-white/5 border-l-4 border-l-red-500 flex flex-col rounded-sm shadow-xl overflow-hidden">
                     <div className="p-6 flex justify-between items-center">
                       <div>
                         <h3 className="font-bold text-white text-lg">{r.message}</h3>
                         <p className="text-zinc-500 text-xs uppercase tracking-widest mt-2">{new Date(r.createdAt).toLocaleString()}</p>
                       </div>
                       <div className="flex items-center gap-2">
                         {activeChatId !== r.id && (
                           <button onClick={() => setActiveChatId(r.id)} className="bg-red-600 hover:bg-red-500 text-white px-6 py-2 text-[10px] uppercase font-black tracking-[0.2em] transition-colors rounded-sm shadow-[0_0_10px_rgba(220,38,38,0.3)]">
                             Hyr në Bisedë
                           </button>
                         )}
                         <button onClick={() => { handleDelete(r.id, 'chatRequests'); if(activeChatId === r.id) setActiveChatId(null); }} className="bg-transparent hover:bg-red-600 border border-red-500/50 text-red-500 hover:text-white px-6 py-2 text-[10px] uppercase font-black tracking-[0.2em] transition-colors rounded-sm shadow-[0_0_10px_rgba(220,38,38,0.1)]">
                           PËRFUNDO
                         </button>
                       </div>
                     </div>
                     {activeChatId === r.id && (
                       <div className="bg-zinc-950 p-6 border-t border-white/5">
                         <div className="space-y-3 mb-4 max-h-64 overflow-y-auto hidden-scroll">
                           {(r.messages || []).map((m: any, i: number) => (
                             <div key={i} className={`flex ${m.role === 'admin' ? 'justify-end' : 'justify-start'}`}>
                               <div className={`p-3 rounded-lg text-sm max-w-[80%] ${m.role === 'admin' ? 'bg-red-600' : 'bg-zinc-800'}`}>
                                 <span className="font-bold block text-xs opacity-50 uppercase tracking-widest mb-1">{m.role === 'admin' ? 'Ti' : 'Klienti'}</span>
                                 {m.content}
                               </div>
                             </div>
                           ))}
                         </div>
                         <form onSubmit={async (e) => {
                           e.preventDefault();
                           const target = e.target as any;
                           const msg = target.msg.value.trim();
                           if (!msg) return;
                           target.msg.value = '';
                           try {
                             const { updateDoc, arrayUnion } = await import('firebase/firestore');
                             await updateDoc(doc(db, 'chatRequests', r.id), {
                               messages: arrayUnion({ role: 'admin', content: msg, timestamp: Date.now() })
                             });
                           } catch (err) {}
                         }} className="flex gap-2">
                           <input type="text" name="msg" placeholder="Shkruaj përgjigjen..." className="flex-grow bg-zinc-900 border border-white/10 p-3 text-sm focus:outline-none focus:border-red-500" />
                           <button type="submit" className="bg-red-600 text-white px-6 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-red-500">Dërgo</button>
                         </form>
                       </div>
                     )}
                   </div>
                 ))}
                 {chatRequests.length === 0 && <div className="text-zinc-600 uppercase font-black tracking-[0.2em] text-sm bg-zinc-900/20 border border-white/5 p-12 text-center rounded-sm">Asnjë kërkesë aktive në këtë moment.</div>}
               </div>
            </motion.div>
          ) : activeTab === 'orders' ? (
            <motion.div key="orders" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <h2 className="text-3xl font-black uppercase tracking-tighter mb-8 text-red-500">Porositë e Reja</h2>
              <div className="space-y-4">
                {orders.map(o => (
                  <div key={o.id} className="bg-zinc-900/50 border border-white/5 rounded-sm p-8 flex flex-col md:flex-row gap-6 justify-between items-start hover:border-red-500/30 transition-colors">
                    <div>
                      <h3 className="font-black text-2xl uppercase tracking-tight">{o.customerName}</h3>
                      <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px] mt-1">{o.phone}</p>
                      <div className="mt-6 p-4 bg-black/50 border border-white/5 rounded-sm">
                        {o.items?.map((it:any, idx:number) => <div key={idx} className="text-[11px] uppercase tracking-wider text-red-400 font-bold flex items-center gap-2"><div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div> {it}</div>)}
                      </div>
                    </div>
                    <div className="text-right flex flex-col items-end">
                      <span className="font-mono text-3xl font-black block mb-4">{o.total.toFixed(2)} €</span>
                      <span className="bg-red-500/10 text-red-500 px-4 py-1.5 text-[10px] uppercase font-black tracking-[0.2em] border border-red-500/30 rounded-sm">Në Pritje</span>
                      <button onClick={() => handleDelete(o.id, 'orders')} className="mt-4 text-zinc-500 hover:text-red-500 text-[10px] uppercase font-bold tracking-widest flex items-center gap-2 transition-colors"><Trash2 size={12}/> Fshi Porosinë</button>
                    </div>
                  </div>
                ))}
                {orders.length === 0 && <div className="text-zinc-600 uppercase font-black tracking-[0.2em] text-sm bg-zinc-900/20 border border-white/5 p-12 text-center rounded-sm">S'ka porosi aktive.</div>}
              </div>
            </motion.div>
          ) : (
            <motion.div key="items" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-12">
              <div className="bg-zinc-900/40 border border-white/5 rounded-sm p-8 max-w-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 rounded-full blur-[80px]"></div>
                
                <h2 className="text-2xl font-black uppercase tracking-tighter mb-8 flex items-center gap-3 relative z-10"><Plus className="text-red-500"/> {activeTab === 'products' ? 'Shto Produkt të Ri' : 'Shto Shpallje në Market'}</h2>
                
                {successMsg && (
                  <div className="mb-6 bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 px-4 py-3 rounded-sm text-xs uppercase font-black tracking-widest flex items-center gap-2">
                    <CheckCircle2 size={16} /> {successMsg}
                  </div>
                )}
                
                <form onSubmit={handleCreate} className="space-y-6 relative z-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] uppercase font-black tracking-[0.2em] text-zinc-500 mb-2">Titulli produktit</label>
                      <input type="text" value={title} onChange={e=>setTitle(e.target.value)} required className="w-full bg-[#030303] border-b border-white/10 p-3 text-sm focus:outline-none focus:border-red-500 transition-colors" placeholder="psh. Michelin Pilot Sport" />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-black tracking-[0.2em] text-zinc-500 mb-2">Çmimi / Ofertë (€)</label>
                      <input type="number" step="0.01" value={price} onChange={e=>setPrice(e.target.value)} required className="w-full bg-[#030303] border-b border-white/10 p-3 text-sm focus:outline-none focus:border-red-500 transition-colors font-mono" placeholder="0.00" />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-black tracking-[0.2em] text-zinc-500 mb-2">Firma / Brendi</label>
                      <input type="text" value={brand} onChange={e=>setBrand(e.target.value)} required className="w-full bg-[#030303] border-b border-white/10 p-3 text-sm focus:outline-none focus:border-red-500 transition-colors" placeholder="psh. Michelin, Pirelli" />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-black tracking-[0.2em] text-zinc-500 mb-2">Përmasa</label>
                      <input type="text" value={size} onChange={e=>setSize(e.target.value)} required className="w-full bg-[#030303] border-b border-white/10 p-3 text-sm focus:outline-none focus:border-red-500 transition-colors" placeholder="psh. 225/45 R17" />
                    </div>
                  </div>
                  {activeTab === 'products' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[10px] uppercase font-black tracking-[0.2em] text-zinc-500 mb-2">Sezoni gomës</label>
                        <select value={season} onChange={e=>setSeason(e.target.value)} required className="w-full bg-[#030303] border-b border-white/10 p-3 text-sm focus:outline-none focus:border-red-500 transition-colors appearance-none">
                          <option value="">Zgjidh sezonin...</option>
                          <option value="summer">Verë (Summer)</option>
                          <option value="winter">Dimër (Winter)</option>
                          <option value="all-season">Të Gjitha (All-Season)</option>
                        </select>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[10px] uppercase font-black tracking-[0.2em] text-zinc-500 mb-2">Emri i Shitësit (Market)</label>
                        <input type="text" value={sellerName} onChange={e=>setSellerName(e.target.value)} required className="w-full bg-[#030303] border-b border-white/10 p-3 text-sm focus:outline-none focus:border-red-500 transition-colors" placeholder="Emri/Mbiemri" />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-black tracking-[0.2em] text-zinc-500 mb-2">Numri Kontaktit (Market)</label>
                        <input type="text" value={sellerPhone} onChange={e=>setSellerPhone(e.target.value)} required className="w-full bg-[#030303] border-b border-white/10 p-3 text-sm focus:outline-none focus:border-red-500 transition-colors" placeholder="+383 4X..." />
                      </div>
                    </div>
                  )}
                  <div>
                    <label className="block text-[10px] uppercase font-black tracking-[0.2em] text-zinc-500 mb-2">Foto e Produktit</label>
                    <div className="flex items-center gap-4">
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="text-xs text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border-0 file:text-[10px] file:uppercase file:font-black file:bg-zinc-800 file:text-white hover:file:bg-zinc-700" />
                      {isUploading && <span className="text-xs text-red-500 animate-pulse font-bold">Duke ngarkuar...</span>}
                      {imageUrl && <img src={imageUrl} alt="Preview" className="w-12 h-12 object-cover rounded-sm border border-white/10" />}
                    </div>
                  </div>
                  <button type="submit" className="bg-red-600 text-white font-black uppercase tracking-[0.2em] text-[10px] px-10 py-5 rounded-sm hover:bg-white hover:text-black mt-4 transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)]">
                    RUHIPRODUKTIN / SHPALLJEN
                  </button>
                </form>
              </div>
              
              <div className="bg-zinc-900/20 border border-white/5 p-8 rounded-sm max-w-5xl">
                 <h2 className="text-xl font-black uppercase tracking-tighter mb-8 text-white">Inventari / Asetet</h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                   {items.map(item => (
                     <div key={item.id} className="bg-black border border-white/5 p-5 rounded-sm flex flex-col justify-between group hover:border-red-500/50 transition-colors relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-16 h-16 bg-red-600/5 rounded-full blur-[20px]"></div>
                        <div className="relative z-10">
                          <p className="font-bold text-sm uppercase tracking-tight truncate pr-4 mb-1">{item.title}</p>
                          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{item.brand} • {item.size}</p>
                        </div>
                        <div className="flex items-end justify-between mt-6 relative z-10">
                          <span className="font-mono text-lg font-black text-white">{item.price}<span className="text-xs text-red-500">€</span></span>
                          <button onClick={() => handleDelete(item.id)} className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-600 hover:bg-red-600 hover:text-white transition-all">
                            <Trash2 size={14}/>
                          </button>
                        </div>
                     </div>
                   ))}
                   {items.length === 0 && <div className="col-span-full text-zinc-600 uppercase font-black tracking-[0.2em] text-xs p-8 text-center">Nuk ka asnjë element në databazë.</div>}
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
