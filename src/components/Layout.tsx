import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, Car, UserCircle, LogOut } from 'lucide-react';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import AIAssistant from './AIAssistant';
import { motion } from 'motion/react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, isAdmin } = useAuth();

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#030303] text-zinc-50 font-sans selection:bg-red-500/30">
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-[#030303]/80 backdrop-blur-xl supports-[backdrop-filter]:bg-[#030303]/60 transition-all duration-300">
        <div className="max-w-[1400px] mx-auto px-6 h-24 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-full border border-red-500/30 flex items-center justify-center text-red-500 transition-all duration-500 group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600 group-hover:shadow-[0_0_20px_rgba(220,38,38,0.4)] group-hover:rotate-12">
              <Car size={24} className="transition-all" />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-2xl tracking-tighter uppercase leading-none">Premium</span>
              <span className="font-bold text-[10px] tracking-[0.3em] uppercase text-red-500">Tires Kosova</span>
            </div>
          </Link>
          
          <div className="hidden md:flex items-center gap-10 text-[11px] font-black tracking-[0.2em] uppercase">
            <Link to="/" className="text-zinc-400 hover:text-white transition-colors relative group">
              BALLINA
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-red-600 transition-all group-hover:w-full"></span>
            </Link>
            <Link to="/shop" className="text-zinc-400 hover:text-white transition-colors relative group">
              Koleksioni
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-red-600 transition-all group-hover:w-full"></span>
            </Link>
            <Link to="/marketplace" className="text-zinc-400 hover:text-white transition-colors relative group">
              Marketi
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-red-600 transition-all group-hover:w-full"></span>
            </Link>
          </div>

          <div className="flex items-center gap-8">
            <Link to="/cart" className="relative text-zinc-400 hover:text-white transition-colors group">
              <ShoppingCart size={24} />
              <span className="absolute -top-2 -right-2 bg-red-600 text-[10px] items-center justify-center flex h-5 w-5 rounded-full font-black text-white shadow-[0_0_10px_rgba(220,38,38,0.5)] group-hover:scale-110 transition-transform">0</span>
            </Link>
            
            {isAdmin ? (
              <div className="flex items-center gap-6">
                <Link to="/admin" className="text-[10px] font-black uppercase tracking-[0.2em] bg-red-600/10 text-red-500 border border-red-500/30 px-4 py-2 hover:bg-red-600 hover:text-white transition-all shadow-[0_0_15px_rgba(220,38,38,0.15)] hover:shadow-[0_0_20px_rgba(220,38,38,0.4)]">Paneli</Link>
                <button onClick={handleLogout} className="text-zinc-500 hover:text-red-500 transition-colors">
                  <LogOut size={22} />
                </button>
              </div>
            ) : (
              <Link to="/admin/login" className="text-zinc-500 hover:text-white transition-colors">
                <UserCircle size={24} />
              </Link>
            )}
          </div>
        </div>
      </nav>

      <main className="flex-grow pt-24">
        {children}
      </main>

      <AIAssistant />

      <footer className="bg-[#030303] border-t border-white/5 pt-20 pb-10 mt-auto">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center gap-3 mb-6 mix-blend-screen">
                <span className="font-black text-3xl tracking-tighter uppercase text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">PREMIUM<span className="text-red-600">TIRES.</span></span>
              </Link>
              <p className="text-zinc-500 font-medium max-w-sm text-sm">Gomat më të mira në tregun e Kosovës. Asnjë kompromis me cilësinë dhe sigurinë tuaj.</p>
            </div>
            <div>
              <h4 className="font-black uppercase tracking-[0.2em] text-[10px] text-zinc-300 mb-6">Navigimi</h4>
              <ul className="space-y-4 text-sm font-medium text-zinc-500">
                <li><Link to="/shop" className="hover:text-red-500 transition-colors">Koleksioni</Link></li>
                <li><Link to="/marketplace" className="hover:text-red-500 transition-colors">Marketi</Link></li>
                <li><a href="#kontakti" className="hover:text-red-500 transition-colors">Kontakti</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black uppercase tracking-[0.2em] text-[10px] text-zinc-300 mb-6">Social</h4>
              <ul className="space-y-4 text-sm font-medium text-zinc-500">
                <li><a href="#" className="hover:text-red-500 transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Facebook</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">TikTok</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-zinc-600 font-bold tracking-wider uppercase">© {new Date().getFullYear()} Premium Tires Republic of Kosovo. All rights reserved.</p>
            <div className="flex gap-4">
              <span className="text-xs text-zinc-600 font-bold uppercase hover:text-white cursor-pointer transition-colors">Privacy</span>
              <span className="text-xs text-zinc-600 font-bold uppercase hover:text-white cursor-pointer transition-colors">Terms</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
