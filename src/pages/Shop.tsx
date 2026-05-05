import { useEffect, useState } from 'react';
import { collection, query, getDocs, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Active filters
  const [filters, setFilters] = useState({
    brand: '',
    season: '',
    minPrice: '',
    maxPrice: ''
  });

  useEffect(() => {
    const q = query(collection(db, 'products'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProducts(data);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const filteredProducts = products.filter(p => {
    let price = parseFloat(p.price);
    if (isNaN(price)) price = 0;

    if (filters.brand && p.brand !== filters.brand) return false;
    if (filters.season && p.season !== filters.season) return false;
    if (filters.minPrice && price < parseFloat(filters.minPrice)) return false;
    if (filters.maxPrice && price > parseFloat(filters.maxPrice)) return false;
    
    return true;
  });

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-12 flex flex-col md:flex-row gap-16 min-h-screen">
      {/* Filters Sidebar */}
      <div className="w-full md:w-64 shrink-0 space-y-12">
        <div className="relative">
          <div className="absolute -left-6 top-2 w-2 h-16 bg-red-600"></div>
          <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-red-500 mb-2">Shop Directory</h2>
          <h1 className="text-6xl font-black uppercase tracking-tighter leading-none text-white">ALL<br/>TIRES<span className="text-red-600">.</span></h1>
        </div>
        
        <div className="space-y-8 bg-[#030303] border border-white/5 p-6 rounded-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-full blur-[40px]"></div>
          
          <div className="relative z-10">
            <label className="text-[10px] uppercase font-black text-white mb-3 block tracking-[0.2em] flex items-center justify-between">
              Brendi <span className="bg-white/10 px-2 py-0.5 rounded-full text-[8px]">{products.length}</span>
            </label>
            <div className="relative">
              <select 
                value={filters.brand} 
                onChange={e => setFilters({ ...filters, brand: e.target.value })}
                className="w-full bg-[#050505] border border-white/10 text-xs font-bold uppercase tracking-widest p-4 appearance-none focus:outline-none focus:border-red-500 transition-colors text-white"
              >
                <option value="">Të Gjitha Format</option>
                <option value="Michelin">Michelin</option>
                <option value="Pirelli">Pirelli</option>
                <option value="Continental">Continental</option>
                <option value="Sava">Sava</option>
                <option value="Tigër">Tigër</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-red-500 font-bold">▼</div>
            </div>
          </div>

          <div className="relative z-10">
            <label className="text-[10px] uppercase font-black text-white mb-3 block tracking-[0.2em]">Sezoni</label>
            <div className="relative">
              <select 
                value={filters.season} 
                onChange={e => setFilters({ ...filters, season: e.target.value })}
                className="w-full bg-[#050505] border border-white/10 text-xs font-bold uppercase tracking-widest p-4 appearance-none focus:outline-none focus:border-red-500 transition-colors text-white"
              >
                <option value="">Të Gjitha Sezonet</option>
                <option value="summer">Verë (Summer)</option>
                <option value="winter">Dimër (Winter)</option>
                <option value="all-season">4 Stinët (All-Season)</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-red-500 font-bold">▼</div>
            </div>
          </div>
          
          <div className="relative z-10 pt-4 border-t border-white/10">
            <label className="text-[10px] uppercase font-black text-white mb-3 block tracking-[0.2em]">Çmimi (EUR)</label>
            <div className="flex gap-4">
              <input 
                type="number" 
                placeholder="Min" 
                value={filters.minPrice}
                onChange={e => setFilters({ ...filters, minPrice: e.target.value })}
                className="w-1/2 bg-[#050505] border border-white/10 text-xs font-bold p-3 focus:outline-none focus:border-red-500 transition-colors text-white"
              />
              <input 
                type="number" 
                placeholder="Max" 
                value={filters.maxPrice}
                onChange={e => setFilters({ ...filters, maxPrice: e.target.value })}
                className="w-1/2 bg-[#050505] border border-white/10 text-xs font-bold p-3 focus:outline-none focus:border-red-500 transition-colors text-white"
              />
            </div>
          </div>
          
          <button 
            onClick={() => setFilters({ brand: '', season: '', minPrice: '', maxPrice: '' })}
            className="w-full bg-transparent border border-red-500/30 text-red-500 hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors text-[10px] font-black uppercase tracking-[0.2em] py-3 mt-4"
          >
            Pastro Filtrat
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="flex-grow">
        {loading ? (
          <div className="h-64 flex items-center justify-center border border-white/5 bg-[#030303]/50">
            <div className="text-red-500 animate-pulse text-xs font-black tracking-[0.3em] uppercase flex items-center gap-4">
              <div className="w-2 h-2 bg-red-600 rounded-full animate-ping"></div>Duke ngarkuar...
            </div>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="h-64 flex items-center justify-center border border-white/5 bg-[#030303]/50">
            <div className="text-zinc-600 text-xs font-black tracking-[0.3em] uppercase">Nuk u gjetën produkte.</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(p => (
              <ProductCard key={p.id} {...p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
