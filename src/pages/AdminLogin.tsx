import { useState } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import { useNavigate } from 'react-router';

export default function AdminLogin() {
  // Pre-filled with the admin email matched in Firestore rules
  const [email, setEmail] = useState('admin@premiumtires.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/admin');
    } catch (err: any) {
      // Nëse llogaria nuk ekziston akoma, e krijojmë automatikisht për testim
      try {
        await createUserWithEmailAndPassword(auth, email, password);
        navigate('/admin');
      } catch (registerErr: any) {
        setError(err.message + " | " + registerErr.message);
      }
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-zinc-900 border border-white/5 p-8">
        <h1 className="text-3xl font-black uppercase tracking-tighter mb-2 text-center">Kyçja - Admin</h1>
        <p className="text-center text-zinc-500 text-sm mb-8">Vetëm për personelin e autorizuar</p>
        
        {error && <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-xs p-3 mb-6 uppercase font-bold tracking-wider">{error}</div>}
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs uppercase font-bold text-zinc-400 mb-2 tracking-wider">Email Admin</label>
            <input 
              type="email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-zinc-950 border border-white/10 p-3 text-sm focus:outline-none focus:border-white transition-colors"
              required 
            />
          </div>
          <div>
            <label className="block text-xs uppercase font-bold text-zinc-400 mb-2 tracking-wider">Fjalëkalimi (Password)</label>
            <input 
              type="password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-zinc-950 border border-white/10 p-3 text-sm focus:outline-none focus:border-white transition-colors"
              required 
            />
          </div>
          <button type="submit" className="w-full bg-white text-black font-bold uppercase tracking-widest text-sm py-4 hover:bg-zinc-200 transition-colors">
            Hyr në Panel
          </button>
        </form>
      </div>
    </div>
  );
}
