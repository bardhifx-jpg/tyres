import { useState } from 'react';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../firebase';
import { useNavigate } from 'react-router';

// A mock cart context would be better, but we'll use a hardcoded state for prototype
export default function Checkout() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // MOCK Cart
  const cartItems = [{ title: 'Michelin Pilot Sport 4S - 225/40 R18', price: 180 }];
  const total = 180;

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, 'orders'), {
        customerName: name,
        phone,
        items: cartItems.map(i => i.title),
        total,
        status: 'pending',
        createdAt: Date.now()
      });
      alert('Order placed successfully! We will contact you soon.');
      navigate('/');
    } catch (err: any) {
      alert('Error placing order: ' + err.message);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-black uppercase tracking-tighter mb-8 bg-zinc-900 inline-block px-4 py-2 border border-white/10">Checkout</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-6">Order Summary</h2>
          <div className="space-y-4">
            {cartItems.map((item, i) => (
              <div key={i} className="flex justify-between items-center text-sm border-b border-white/5 pb-4">
                <span className="font-bold">{item.title}</span>
                <span className="font-mono">{item.price.toFixed(2)} €</span>
              </div>
            ))}
            <div className="flex justify-between items-center text-lg mt-8 border-t border-white/10 pt-4 font-bold">
              <span>TOTAL</span>
              <span className="font-mono text-2xl">{total.toFixed(2)} €</span>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 border border-white/10 p-8">
          <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-6">Your Details</h2>
          <form onSubmit={handleOrder} className="space-y-6">
            <div>
              <label className="block text-xs uppercase font-bold text-zinc-400 mb-2 tracking-wider">Full Name</label>
              <input 
                type="text" 
                value={name}
                onChange={e=>setName(e.target.value)}
                required
                className="w-full bg-zinc-950 border border-white/10 p-3 text-sm focus:border-white focus:outline-none transition-colors"
                placeholder="Ex. Bekim Hasani"
              />
            </div>
            <div>
              <label className="block text-xs uppercase font-bold text-zinc-400 mb-2 tracking-wider">Phone Number</label>
              <input 
                type="text" 
                value={phone}
                onChange={e=>setPhone(e.target.value)}
                required
                className="w-full bg-zinc-950 border border-white/10 p-3 text-sm focus:border-white focus:outline-none transition-colors"
                placeholder="+383 4X XXX XXX"
              />
            </div>
            <button
              disabled={loading}
              className="w-full bg-white text-black font-bold uppercase tracking-widest text-sm py-4 hover:bg-zinc-200 transition-colors disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Place Order'}
            </button>
            <p className="text-zinc-500 text-xs text-center">Payment is done on delivery.</p>
          </form>
        </div>
      </div>
    </div>
  );
}
