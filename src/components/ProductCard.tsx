import { ShoppingCart, Plus } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  brand: string;
  size: string;
  imageUrl?: string;
}

export default function ProductCard({ id, title, price, brand, size, imageUrl }: ProductCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="group relative bg-[#030303] border border-white/5 overflow-hidden flex flex-col hover:border-red-500/30 transition-all duration-300"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-red-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="aspect-square bg-[#050505] p-6 relative flex items-center justify-center border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-red-600/10 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        {imageUrl ? (
          <img src={imageUrl} alt={title} className="w-full h-full object-contain mix-blend-screen transition-all duration-500 group-hover:scale-110 drop-shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:drop-shadow-[0_0_20px_rgba(220,38,38,0.2)] relative z-10" />
        ) : (
          <div className="w-32 h-32 rounded-full border-[10px] border-[#111] shadow-inner flex items-center justify-center relative z-10 group-hover:border-[#222] transition-colors"><span className="text-[8px] font-black uppercase tracking-[0.3em] text-zinc-700">TIRE</span></div> /* Placeholder Tire */
        )}
        <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1.5 text-[9px] uppercase font-black tracking-[0.3em] text-red-500 border border-white/5 rounded-sm z-20">
          {brand}
        </div>
      </div>
      <div className="p-6 flex-grow flex flex-col justify-between relative z-10 bg-gradient-to-t from-red-600/5 to-transparent">
        <div>
          <h3 className="font-black text-xl uppercase tracking-tighter line-clamp-1 group-hover:text-red-500 transition-colors">{title}</h3>
          <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-2">{size}</p>
        </div>
        <div className="flex items-end justify-between mt-8">
          <div>
            <span className="font-mono text-2xl font-black text-white group-hover:text-red-500 transition-colors">{price.toFixed(2)} <span className="text-sm text-red-500">€</span></span>
          </div>
          <button className="h-12 w-12 bg-zinc-900 border border-white/5 text-white flex items-center justify-center group-hover:bg-red-600 group-hover:border-red-500 transition-all rounded-sm shadow-[0_0_10px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_20px_rgba(220,38,38,0.4)]">
            <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
