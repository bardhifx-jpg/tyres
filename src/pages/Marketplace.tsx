import { useEffect, useState } from 'react';
import { collection, query, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Marketplace() {
  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [brandFilter, setBrandFilter] = useState('Të gjitha');

  const categories = ['Të gjitha', 'Michelin', 'Pirelli', 'Continental', 'Sava', 'Tigër', 'Tjera'];

  useEffect(() => {
    const q = query(collection(db, 'marketplace'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setListings(data);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const filtered = listings.filter(l => {
    if (brandFilter === 'Të gjitha') return true;
    const isMainBrand = ['Michelin', 'Pirelli', 'Continental', 'Sava', 'Tigër'].includes(l.brand);
    if (brandFilter === 'Tjera') return !isMainBrand;
    return l.brand.toLowerCase() === brandFilter.toLowerCase();
  });

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-white">
      <div className="bg-gradient-to-b from-[#062c21] to-zinc-950 pt-20 pb-12 border-b border-emerald-500/10 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-50"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
             <ShieldCheck size={14} /> Goma nga Shitësit tjerë
          </div>
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter drop-shadow-lg text-transparent bg-clip-text bg-gradient-to-r from-white to-emerald-200">
            KËNDI I MARKETIT
          </h1>
          <p className="text-emerald-500/70 mt-4 text-base font-medium tracking-wide max-w-2xl">
            Tregu i Kosovës për goma nga shitësit e ndryshëm. Eksploro mundësitë dhe kurse pa kompromis.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-wrap gap-3 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setBrandFilter(cat)}
              className={`px-6 py-3 rounded-sm text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                brandFilter === cat 
                ? 'bg-emerald-500 text-black shadow-[0_0_15px_rgba(16,185,129,0.4)]' 
                : 'bg-zinc-900 text-zinc-400 border border-white/5 hover:border-emerald-500/50 hover:text-emerald-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
             <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24 bg-zinc-900/30 border border-white/5 rounded-2xl">
            <h2 className="text-2xl font-bold text-zinc-500 uppercase tracking-tight">Nuk u gjet asnjë shpallje</h2>
            <p className="text-zinc-600 mt-2 text-sm">Provo të ndryshosh filtrat.</p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            <AnimatePresence>
              {filtered.map(p => (
                <motion.div 
                  key={p.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-zinc-900/80 border border-white/5 hover:border-emerald-500/50 flex flex-col group rounded-sm overflow-hidden transition-all duration-500 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]"
                >
                  <div className="aspect-[4/3] bg-black flex items-center justify-center relative overflow-hidden">
                    {p.imageUrl ? (
                      <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                    ) : (
                      <div className="w-24 h-24 rounded-full border-[6px] border-zinc-800" />
                    )}
                    <div className="absolute top-0 right-0 bg-emerald-500 text-black px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-bl-xl shadow-md">
                      {p.brand}
                    </div>
                  </div>
                  <div className="p-6 flex-grow flex flex-col justify-between relative bg-gradient-to-t from-emerald-950/20 to-transparent">
                    <div>
                      <h3 className="font-bold text-lg uppercase tracking-tight line-clamp-2 leading-tight">{p.title}</h3>
                      <div className="bg-white/5 inline-block px-2 py-1 mt-3 rounded-sm">
                        <p className="text-emerald-400 text-xs uppercase font-extrabold tracking-widest">{p.size}</p>
                      </div>
                    </div>
                    
                    <div className="w-full h-px bg-white/5 my-5"></div>
                    
                    <div className="text-xs space-y-2 text-zinc-400 font-medium">
                      <p className="flex justify-between">
                        <span className="uppercase tracking-wider opacity-60">Shitësi</span> 
                        <span className="text-white font-bold">{p.sellerName}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="uppercase tracking-wider opacity-60">Tel</span> 
                        <span className="text-emerald-400 font-bold">{p.sellerPhone}</span>
                      </p>
                    </div>
                    
                    <div className="mt-6 flex items-end justify-between">
                      <span className="font-mono text-3xl font-black text-white">{p.price.toFixed(2)}<span className="text-sm opacity-50 ml-1">€</span></span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
