import { useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { compressImage } from '../../lib/imageUtils';
import { Save, Image as ImageIcon, Plus, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function CMSManager() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [content, setContent] = useState<any>({
    heroImage: '',
    aboutImage: '',
    contactImage: '',
    categories: [
      { tag: 'Verore',  name: 'Verë', query: 'summer', img: '' },
      { tag: 'Dimërore', name: 'Dimër', query: 'winter', img: '' },
      { tag: 'All-Season', name: 'Mix',   query: 'all-season', img: '' }
    ],
    offers: [
      { id: '1', title: 'Michelin Pilot Sport 4S', tag: '-25% Zbritje', price: '165.99', oldPrice: '220.00', image: 'https://images.unsplash.com/photo-1620853755452-fdd24b3b145d?auto=format&fit=crop&q=80' },
      { id: '2', title: 'Pirelli P-Zero Nero', tag: 'Zgjedhja Nr. 1', price: '210.00', oldPrice: '280.00', image: 'https://images.unsplash.com/photo-1598285994276-88a2e4fe031c?auto=format&fit=crop&q=80' },
      { id: '3', title: 'Continental SportContact 7', tag: 'Best Value', price: '185.50', oldPrice: '', image: 'https://images.unsplash.com/photo-1610647313824-34614e5485ea?auto=format&fit=crop&q=80' }
    ],
    testimonials: [],
    contactInfo: { address: '', phone: '', email: '', hours: '' }
  });

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const docRef = doc(db, 'siteContent', 'home');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        // If the DB has empty offers or missing offers, preserve our defaults
        if (data.offers && data.offers.length > 0) {
          setContent((prev: any) => ({ ...prev, ...data }));
        } else {
          setContent((prev: any) => ({ ...prev, ...data, offers: prev.offers }));
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await setDoc(doc(db, 'siteContent', 'home'), content);
      alert('Të dhënat u ruajtën me sukses!');
    } catch (err) {
      console.error(err);
      alert('Gabim gjatë ruajtjes.');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: string, index?: number, subfield?: string) => {
    if (e.target.files && e.target.files[0]) {
      try {
        const base64 = await compressImage(e.target.files[0]);
        if (index !== undefined && subfield) {
          const newList = [...content[field]];
          newList[index][subfield] = base64;
          setContent({ ...content, [field]: newList });
        } else {
          setContent({ ...content, [field]: base64 });
        }
      } catch (err) {
        alert('Gabim gjatë kompresimit të fotos.');
      }
    }
  };

  if (loading) return <div className="animate-pulse text-zinc-500 font-bold uppercase">Po ngarkohet përmbajtja...</div>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black uppercase tracking-tighter text-red-500">Përmbajtja e Faqes</h2>
        <button onClick={handleSave} disabled={saving} className="bg-red-600 text-white font-black uppercase tracking-[0.2em] text-[10px] px-8 py-4 rounded-sm flex items-center gap-2 hover:bg-red-500 disabled:opacity-50 transition-colors">
          <Save size={16} /> {saving ? 'Duke ruajtur...' : 'Ruaj Ndryshimet'}
        </button>
      </div>

      {/* Hero Content */}
      <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-sm">
        <h3 className="text-sm font-black uppercase tracking-widest text-white mb-6">Fotot Kryesore</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
             <label className="block text-[10px] uppercase font-black text-zinc-400 mb-2">Foto e Sfondit (Hero)</label>
             {content.heroImage && <img src={content.heroImage} className="w-full h-32 object-cover rounded-sm mb-4 border border-zinc-800" alt="Hero" />}
             <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'heroImage')} className="text-xs w-full text-zinc-400 file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-zinc-800 file:text-white" />
          </div>
          <div>
             <label className="block text-[10px] uppercase font-black text-zinc-400 mb-2">Foto 'Rreth Nesh'</label>
             {content.aboutImage && <img src={content.aboutImage} className="w-full h-32 object-cover rounded-sm mb-4 border border-zinc-800" alt="About" />}
             <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'aboutImage')} className="text-xs w-full text-zinc-400 file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-zinc-800 file:text-white" />
          </div>
        </div>
      </div>

      {/* Contact Info & Image */}
      <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-sm">
        <h3 className="text-sm font-black uppercase tracking-widest text-white mb-6">Kontakti & Informacione & Foto e Sfondit</h3>
        
        <div className="mb-6 border-b border-white/5 pb-6">
          <label className="block text-[10px] uppercase font-black text-zinc-400 mb-2">Foto e Sfondit tek Kontakti</label>
          {content.contactImage && <img src={content.contactImage} className="w-full h-32 object-cover rounded-sm mb-4 border border-zinc-800" alt="Contact BG" />}
          <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'contactImage')} className="text-xs w-full text-zinc-400 file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-zinc-800 file:text-white" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-[10px] uppercase font-black text-zinc-400 mb-2">Adresa</label>
            <input type="text" value={content.contactInfo.address} onChange={e => setContent({...content, contactInfo: {...content.contactInfo, address: e.target.value}})} className="w-full bg-[#030303] border border-white/10 p-3 text-sm" />
          </div>
          <div>
            <label className="block text-[10px] uppercase font-black text-zinc-400 mb-2">Telefoni</label>
            <input type="text" value={content.contactInfo.phone} onChange={e => setContent({...content, contactInfo: {...content.contactInfo, phone: e.target.value}})} className="w-full bg-[#030303] border border-white/10 p-3 text-sm" />
          </div>
          <div>
            <label className="block text-[10px] uppercase font-black text-zinc-400 mb-2">Email</label>
            <input type="text" value={content.contactInfo.email} onChange={e => setContent({...content, contactInfo: {...content.contactInfo, email: e.target.value}})} className="w-full bg-[#030303] border border-white/10 p-3 text-sm" />
          </div>
          <div>
            <label className="block text-[10px] uppercase font-black text-zinc-400 mb-2">Orari</label>
            <input type="text" value={content.contactInfo.hours} onChange={e => setContent({...content, contactInfo: {...content.contactInfo, hours: e.target.value}})} className="w-full bg-[#030303] border border-white/10 p-3 text-sm" placeholder="Hëne - Shtunë: 08:00 - 18:00" />
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-sm">
        <h3 className="text-sm font-black uppercase tracking-widest text-white mb-6">Fotot e Kategorive (Koleksionet)</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {content.categories.map((cat: any, idx: number) => (
            <div key={idx}>
               <label className="block text-[10px] uppercase font-black text-zinc-400 mb-2">{cat.tag}</label>
               {cat.img ? <img src={cat.img} className="w-full h-32 object-cover rounded-sm mb-4 border border-zinc-800" alt={cat.tag} /> : <div className="w-full h-32 bg-zinc-900 mb-4 rounded-sm"></div>}
               <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'categories', idx, 'img')} className="text-xs w-full text-zinc-400 file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-zinc-800 file:text-white" />
            </div>
          ))}
        </div>
      </div>

      {/* Offers / Super Cmimet */}
      <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-sm font-black uppercase tracking-widest text-white">Super Çmimet (Ofertat)</h3>
          <button onClick={() => setContent({...content, offers: [...content.offers, { id: Date.now().toString(), title: '', price: '', oldPrice: '', tag: 'Zbritje', image: '' }]})} className="bg-zinc-800 text-white text-[10px] font-black uppercase px-4 py-2 rounded-sm flex items-center gap-2 hover:bg-zinc-700">
            <Plus size={14}/> Shto Ofertë
          </button>
        </div>
        
        <div className="space-y-6">
          {content.offers.map((offer: any, idx: number) => (
            <div key={offer.id || idx} className="grid grid-cols-1 md:grid-cols-6 gap-4 p-4 border border-zinc-800 bg-[#050505] relative">
              <button onClick={() => { const newOffers = [...content.offers]; newOffers.splice(idx, 1); setContent({...content, offers: newOffers}); }} className="absolute -top-3 -right-3 bg-red-600 text-white p-2 rounded-full hover:bg-red-500"><Trash2 size={12}/></button>
              
              <div className="md:col-span-1">
                {offer.image ? <img src={offer.image} className="w-full h-24 object-cover mb-2" alt="offer"/> : <div className="w-full h-24 bg-zinc-900 flex items-center justify-center text-[10px] text-zinc-500 mb-2">S'ka foto</div>}
                <input type="file" accept="image/*" onChange={e => handleImageUpload(e, 'offers', idx, 'image')} className="text-[10px] w-full" />
              </div>
              <div className="md:col-span-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div><label className="text-[10px] text-zinc-500 uppercase block">Titulli / Brendi</label><input type="text" value={offer.title} onChange={e => { const newO = [...content.offers]; newO[idx].title = e.target.value; setContent({...content, offers: newO}); }} className="w-full bg-zinc-900 border border-zinc-800 p-2 text-sm" /></div>
                <div><label className="text-[10px] text-zinc-500 uppercase block">Tag/Stema</label><input type="text" value={offer.tag} onChange={e => { const newO = [...content.offers]; newO[idx].tag = e.target.value; setContent({...content, offers: newO}); }} className="w-full bg-zinc-900 border border-zinc-800 p-2 text-sm" /></div>
                <div><label className="text-[10px] text-zinc-500 uppercase block">Çmimi Ri (€)</label><input type="text" value={offer.price} onChange={e => { const newO = [...content.offers]; newO[idx].price = e.target.value; setContent({...content, offers: newO}); }} className="w-full bg-zinc-900 border border-zinc-800 p-2 text-sm" /></div>
                <div><label className="text-[10px] text-zinc-500 uppercase block">Çmimi Vjetër (€)</label><input type="text" value={offer.oldPrice} onChange={e => { const newO = [...content.offers]; newO[idx].oldPrice = e.target.value; setContent({...content, offers: newO}); }} className="w-full bg-zinc-900 border border-zinc-800 p-2 text-sm" /></div>
              </div>
            </div>
          ))}
          {content.offers.length === 0 && <p className="text-xs text-zinc-500">Nuk ka asnjë ofertë.</p>}
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-sm font-black uppercase tracking-widest text-white">Shoferët - Çfarë Thonë</h3>
          <button onClick={() => setContent({...content, testimonials: [...content.testimonials, { id: Date.now().toString(), name: '', text: '', car: '', image: '' }]})} className="bg-zinc-800 text-white text-[10px] font-black uppercase px-4 py-2 rounded-sm flex items-center gap-2 hover:bg-zinc-700">
            <Plus size={14}/> Shto Testimonial
          </button>
        </div>
        
        <div className="space-y-6">
          {content.testimonials.map((testim: any, idx: number) => (
            <div key={testim.id || idx} className="grid grid-cols-1 md:grid-cols-6 gap-4 p-4 border border-zinc-800 bg-[#050505] relative">
              <button onClick={() => { const newT = [...content.testimonials]; newT.splice(idx, 1); setContent({...content, testimonials: newT}); }} className="absolute -top-3 -right-3 bg-red-600 text-white p-2 rounded-full hover:bg-red-500"><Trash2 size={12}/></button>
              
              <div className="md:col-span-1">
                {testim.image ? <img src={testim.image} className="w-full h-24 object-cover mb-2 rounded-full" alt="avatar"/> : <div className="w-full h-24 bg-zinc-900 rounded-full flex items-center justify-center text-[10px] text-zinc-500 mb-2">Mini Foto</div>}
                <input type="file" accept="image/*" onChange={e => handleImageUpload(e, 'testimonials', idx, 'image')} className="text-[10px] w-full" />
              </div>
              <div className="md:col-span-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div><label className="text-[10px] text-zinc-500 uppercase block">Emri i Shoferit</label><input type="text" value={testim.name} onChange={e => { const newT = [...content.testimonials]; newT[idx].name = e.target.value; setContent({...content, testimonials: newT}); }} className="w-full bg-zinc-900 border border-zinc-800 p-2 text-sm" /></div>
                <div><label className="text-[10px] text-zinc-500 uppercase block">Vetura (psh. Audi A6)</label><input type="text" value={testim.car} onChange={e => { const newT = [...content.testimonials]; newT[idx].car = e.target.value; setContent({...content, testimonials: newT}); }} className="w-full bg-zinc-900 border border-zinc-800 p-2 text-sm" /></div>
                <div className="lg:col-span-2"><label className="text-[10px] text-zinc-500 uppercase block">Koment/Teksti</label><textarea value={testim.text} onChange={e => { const newT = [...content.testimonials]; newT[idx].text = e.target.value; setContent({...content, testimonials: newT}); }} className="w-full bg-zinc-900 border border-zinc-800 p-2 text-sm h-20" /></div>
              </div>
            </div>
          ))}
          {content.testimonials.length === 0 && <p className="text-xs text-zinc-500">Nuk ka asnjë koment.</p>}
        </div>
      </div>
      
    </motion.div>
  );
}
