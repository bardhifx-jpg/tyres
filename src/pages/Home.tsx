import { Link } from 'react-router';
import { ChevronRight, ShieldCheck, Zap, Phone, MapPin, Mail, Clock, CheckCircle2, Quote, ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import ProductCard from '../components/ProductCard';
import { useRef, useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const [siteContent, setSiteContent] = useState<any>(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'siteContent', 'home'));
        if (docSnap.exists()) {
          setSiteContent(docSnap.data());
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchContent();
  }, []);

  return (
    <div className="bg-[#030303] font-sans selection:bg-red-500/30 text-white overflow-hidden" ref={containerRef}>
      
      {/* 💥 OMEGA HERO SECTION (Editorial/Dark Luxury) */}
      <section className="relative min-h-[100vh] flex items-center overflow-hidden">
        {/* Background Parallax */}
        <motion.div style={{ y, opacity }} className="absolute inset-0 z-0 origin-center">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-black/50 z-10" />
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-red-600/20 rounded-full blur-[150px] mix-blend-screen -translate-y-1/2 translate-x-1/3 object-cover animate-pulse pointer-events-none" />
          <img 
            src={siteContent?.heroImage || "https://images.unsplash.com/photo-1611016186353-9af58c69a533?q=80&w=2671&auto=format&fit=crop"} 
            alt="Aggressive Performance Car" 
            className="w-full h-full object-cover object-center sm:object-right"
          />
        </motion.div>
        
        {/* Hero Content */}
        <div className="relative z-20 max-w-[1400px] mx-auto w-full px-6 pt-20">
          <motion.div
            initial="hidden"
            animate="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.2, delayChildren: 0.1 }
              }
            }}
            className="flex flex-col gap-6"
          >
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }} className="inline-flex items-center gap-3 border border-red-500/30 bg-red-950/30 text-red-400 uppercase tracking-[0.2em] text-[10px] sm:text-xs font-black px-5 py-2.5 w-max rounded-full backdrop-blur-md shadow-[0_0_20px_rgba(220,38,38,0.2)]">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping absolute"></span>
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              Lidership në Kosovë
            </motion.div>
            
            <motion.h1 
              variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }}
              className="text-[12vw] sm:text-[8rem] md:text-[10rem] font-sans font-black uppercase tracking-tighter leading-[0.8] drop-shadow-2xl"
            >
              <span className="text-white block" style={{ textShadow: '0 10px 40px rgba(0,0,0,0.5)' }}>FORCË</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400 block -mt-2">ABSOLUTE.</span>
            </motion.h1>
            
            <motion.p 
              variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }}
              className="max-w-xl text-zinc-400 mt-4 text-lg md:text-xl font-medium leading-relaxed border-l-2 border-red-600 pl-6 backdrop-blur-sm bg-black/10 py-2"
            >
              Krijuar për të dominuar. Zgjidhni midis <strong className="text-white">Michelin, Pirelli</strong>, dhe <strong className="text-white">Continental</strong>. Asnjë kompromis, vetëm performancë e pastër.
            </motion.p>
            
            <motion.div 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
              className="flex flex-wrap gap-6 mt-8"
            >
              <Link to="/shop" className="group relative bg-red-600 text-white px-10 py-5 font-black uppercase tracking-[0.15em] text-sm flex items-center gap-3 transition-all rounded-sm overflow-hidden shadow-[0_0_40px_rgba(220,38,38,0.4)] hover:shadow-[0_0_60px_rgba(220,38,38,0.6)] hover:scale-105 active:scale-95 z-10">
                <div className="absolute inset-0 w-0 bg-white transition-all duration-[250ms] ease-out group-hover:w-full opacity-10"></div>
                <span className="relative z-10 flex gap-2 items-center">Eksploro Koleksionin <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></span>
              </Link>
              
              <a href="#kontakti" className="group relative bg-transparent border border-white/20 hover:border-white/60 text-white px-10 py-5 font-black uppercase tracking-[0.15em] text-sm flex items-center gap-3 transition-all rounded-sm backdrop-blur-md">
                Konsultë Falas
              </a>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500 uppercase tracking-widest text-[10px] font-bold z-20"
        >
          Zbulo
          <div className="w-px h-16 bg-gradient-to-b from-red-600 to-transparent"></div>
        </motion.div>
      </section>

      {/* 🚀 Brand Marquee (Sleek Brutalist) */}
      <section className="py-8 border-y border-white/5 bg-[#030303] relative overflow-hidden flex whitespace-nowrap z-20 shadow-2xl">
        <div className="animate-marquee flex gap-24 items-center opacity-50 hover:opacity-100 transition-opacity duration-500 min-w-full">
           <span className="text-3xl md:text-5xl font-black font-serif italic tracking-widest text-white">MICHELIN</span>
           <span className="text-3xl md:text-5xl font-black tracking-widest uppercase text-white outline-text">PIRELLI</span>
           <span className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white line-through decoration-red-600">CONTINENTAL</span>
           <span className="text-3xl md:text-5xl font-black tracking-widest uppercase text-white">GOODYEAR</span>
           <span className="text-3xl md:text-5xl font-black font-serif italic tracking-widest text-white border-l border-white/20 pl-24">MICHELIN</span>
           <span className="text-3xl md:text-5xl font-black tracking-widest uppercase text-white outline-text">PIRELLI</span>
        </div>
      </section>

      {/* 🔥 Ofertat e Çmendura (Dark Luxury Cards) */}
      <section className="py-32 relative hidden sm:block overflow-hidden" id="oferta">
        {/* Background abstract shape */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[500px] bg-red-600/5 blur-[200px] rounded-[100%] pointer-events-none -rotate-12"></div>
        
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="flex flex-col gap-4">
              <motion.div initial={{ opacity:0, x:-20 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} className="inline-flex items-center gap-3 bg-red-500/10 border border-red-500/20 text-red-500 uppercase tracking-[0.2em] font-bold px-4 py-1.5 w-max rounded-sm">
                <Zap size={14} className="fill-red-500" /> Ofertë e Kufizuar
              </motion.div>
              <h2 className="text-5xl md:text-[5rem] leading-[0.85] font-black uppercase tracking-tighter">
                Super Çmime. <br/><span className="text-zinc-600 italic font-serif font-light tracking-widest text-4xl md:text-6xl">Sasi Limite.</span>
              </h2>
            </div>
            <Link to="/shop" className="group flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em] text-white hover:text-red-500 transition-colors">
              Shiko Dhomën e Ofertës <div className="w-10 h-px bg-current transition-all group-hover:w-16"></div>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Styled Offer Cards */}
            {siteContent?.offers?.length > 0 ? (
              siteContent.offers.map((offer: any, index: number) => (
                <motion.div key={offer.id} initial={{ opacity:0, y:50 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay: index * 0.1 }} className={`group relative ${index === 1 ? 'md:-translate-y-10' : ''}`}>
                   <div className={`absolute -inset-[2px] bg-gradient-to-b ${index === 1 ? 'from-red-600' : 'from-red-600/50'} to-transparent rounded-xl blur opacity-30 group-hover:opacity-100 transition duration-700`}></div>
                   <div className={`relative h-full bg-[#080808] border ${index === 1 ? 'border-red-500/30 shadow-red-900/20' : 'border-white/10'} rounded-xl overflow-hidden p-6 hidden-scroll transform group-hover:-translate-y-3 transition-transform duration-500 shadow-2xl`}>
                     <div className={`absolute top-4 right-4 ${index === 1 ? 'bg-red-600' : 'bg-red-600/80'} text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-sm animate-pulse shadow-[0_0_15px_rgba(220,38,38,0.5)] z-10`}>{offer.tag}</div>
                     <div className="aspect-[4/3] bg-zinc-900 rounded-lg overflow-hidden mb-6 relative">
                        <img src={offer.image || "https://images.unsplash.com/photo-1620853755452-fdd24b3b145d?auto=format&fit=crop&q=80"} alt={offer.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-[2s] ease-out"/>
                     </div>
                     <p className="text-red-500 font-bold uppercase tracking-widest text-[10px] mb-2">{(offer.title || 'Ofertë').split(' ')[0]}</p>
                     <h3 className="text-2xl font-black uppercase tracking-tight mb-4">{offer.title || 'Ofertë Speciale'}</h3>
                     <div className="flexItems-end justify-between items-end border-t border-white/10 pt-4 mt-auto">
                        <div>
                          {offer.oldPrice && <p className="text-zinc-500 line-through text-lg font-mono">{parseFloat(offer.oldPrice).toFixed(2)}€</p>}
                          <p className="text-4xl lg:text-5xl font-black tracking-tighter text-white">{offer.price}<span className="text-xl text-red-500">€</span></p>
                        </div>
                        <button className={`w-12 h-12 rounded-full border ${index === 1 ? 'border-red-500/50 bg-red-600 text-white hover:bg-red-700' : 'border-red-500/50 text-red-500 hover:bg-red-500 hover:text-white'} flex items-center justify-center transition-colors group-hover:rotate-45`}>
                          <ChevronRight size={20} />
                        </button>
                     </div>
                   </div>
                </motion.div>
              ))
            ) : (
              <>
                <motion.div initial={{ opacity:0, y:50 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay: 0.1 }} className="group relative">
                   <div className="absolute -inset-[2px] bg-gradient-to-b from-red-600 to-transparent rounded-xl blur opacity-30 group-hover:opacity-100 transition duration-700"></div>
                   <div className="relative h-full bg-[#080808] border border-white/10 rounded-xl overflow-hidden p-6 hidden-scroll transform group-hover:-translate-y-3 transition-transform duration-500 shadow-2xl">
                     <div className="absolute top-4 right-4 bg-red-600 text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-sm animate-pulse shadow-[0_0_15px_rgba(220,38,38,0.5)] z-10">-25% Zbritje</div>
                     <div className="aspect-[4/3] bg-zinc-900 rounded-lg overflow-hidden mb-6 relative">
                        <img src="https://images.unsplash.com/photo-1620853755452-fdd24b3b145d?auto=format&fit=crop&q=80" alt="Michelin" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-[2s] ease-out"/>
                     </div>
                     <p className="text-red-500 font-bold uppercase tracking-widest text-[10px] mb-2">Michelin Sport</p>
                     <h3 className="text-2xl font-black uppercase tracking-tight mb-4">Pilot Sport 4S</h3>
                     <div className="flexItems-end justify-between items-end border-t border-white/10 pt-4 mt-auto">
                        <div>
                          <p className="text-zinc-500 line-through text-lg font-mono">220.00€</p>
                          <p className="text-4xl font-black tracking-tighter text-white">165<span className="text-xl text-red-500">.99€</span></p>
                        </div>
                        <button className="w-12 h-12 rounded-full border border-red-500/50 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-colors group-hover:rotate-45">
                          <ChevronRight size={20} />
                        </button>
                     </div>
                   </div>
                </motion.div>
    
                <motion.div initial={{ opacity:0, y:50 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay: 0.2 }} className="group relative md:-translate-y-10">
                   <div className="absolute -inset-[2px] bg-gradient-to-b from-red-600 to-transparent rounded-xl blur opacity-30 group-hover:opacity-100 transition duration-700"></div>
                   <div className="relative h-full bg-[#080808] border border-red-500/30 rounded-xl overflow-hidden p-6 hidden-scroll transform group-hover:-translate-y-3 transition-transform duration-500 shadow-2xl shadow-red-900/20">
                     <div className="absolute top-4 right-4 bg-red-600 text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-sm animate-pulse shadow-[0_0_15px_rgba(220,38,38,0.5)] z-10">Zgjedhja Nr. 1</div>
                     <div className="aspect-[4/3] bg-zinc-900 rounded-lg overflow-hidden mb-6 relative">
                        <img src="https://images.unsplash.com/photo-1598285994276-88a2e4fe031c?auto=format&fit=crop&q=80" alt="Pirelli" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-[2s] ease-out"/>
                     </div>
                     <p className="text-red-500 font-bold uppercase tracking-widest text-[10px] mb-2">Pirelli Extreme</p>
                     <h3 className="text-2xl font-black uppercase tracking-tight mb-4">P-Zero Nero</h3>
                     <div className="flexItems-end justify-between items-end border-t border-white/10 pt-4 mt-auto">
                        <div>
                          <p className="text-zinc-500 line-through text-lg font-mono">280.00€</p>
                          <p className="text-5xl font-black tracking-tighter text-white">210<span className="text-xl text-red-500">.00€</span></p>
                        </div>
                        <button className="w-12 h-12 rounded-full border border-red-500/50 flex items-center justify-center bg-red-600 text-white hover:bg-red-700 transition-colors shadow-[0_0_15px_rgba(220,38,38,0.5)] group-hover:rotate-45">
                          <ChevronRight size={20} />
                        </button>
                     </div>
                   </div>
                </motion.div>
    
                <motion.div initial={{ opacity:0, y:50 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay: 0.3 }} className="group relative">
                   <div className="relative h-full bg-[#080808] border border-white/10 rounded-xl overflow-hidden p-6 hidden-scroll transform group-hover:-translate-y-3 transition-transform duration-500 shadow-2xl">
                     <div className="absolute top-4 right-4 bg-zinc-700 text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-sm z-10">Best Value</div>
                     <div className="aspect-[4/3] bg-zinc-900 rounded-lg overflow-hidden mb-6 relative">
                        <img src="https://images.unsplash.com/photo-1610647313824-34614e5485ea?auto=format&fit=crop&q=80" alt="Continental" className="w-full h-full object-cover grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-[2s] ease-out"/>
                     </div>
                     <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px] mb-2">Continental Advanced</p>
                     <h3 className="text-2xl font-black uppercase tracking-tight mb-4">SportContact 7</h3>
                     <div className="flexItems-end justify-between items-end border-t border-white/10 pt-4 mt-auto">
                        <div>
                          <p className="text-4xl font-black tracking-tighter text-white">185<span className="text-xl text-zinc-500">.50€</span></p>
                        </div>
                        <button className="w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 hover:bg-white hover:text-black transition-colors group-hover:rotate-45">
                          <ChevronRight size={20} />
                        </button>
                     </div>
                   </div>
                </motion.div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 🛡️ Pse Ne? (Features Brutalist Split) */}
      <section className="py-24 border-y border-white/5 bg-[#050505]">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col lg:flex-row gap-16 lg:gap-24">
          <div className="lg:w-1/3 flex flex-col justify-center">
            <h2 className="text-6xl font-black uppercase tracking-tighter mb-8 leading-[0.85]">
              STANDARD<br/><span className="text-red-500">I ARTË.</span>
            </h2>
            <p className="text-zinc-400 font-medium mb-10 text-lg">Ne nuk shesim thjesht goma. Ne ofrojmë siguri, adrenalinë dhe shërbim Premium pa asnjë kompromis.</p>
            <div className="w-full h-px bg-white/10 mb-10"></div>
          </div>
          
          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="border border-white/10 p-10 hover:border-red-500/50 hover:bg-zinc-900/50 transition-colors group">
              <ShieldCheck size={40} className="text-red-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4">Garanci Totale</h3>
              <p className="text-zinc-500 font-medium leading-relaxed">Çdo gomë vjen me garanci fabrikore dhe certifikatë origjinaliteti. Lirim kualiteti.</p>
            </div>
            <div className="border border-white/10 p-10 hover:border-red-500/50 hover:bg-zinc-900/50 transition-colors group translate-y-0 sm:translate-y-8">
              <Zap size={40} className="text-red-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4">Express Kosovë</h3>
              <p className="text-zinc-500 font-medium leading-relaxed">Stoku më i madh në Prishtinë. Dërgesa të menjëhershme kudo në Republikën e Kosovës.</p>
            </div>
            <div className="border border-white/10 p-10 hover:border-red-500/50 hover:bg-zinc-900/50 transition-colors group">
              <CheckCircle2 size={40} className="text-red-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4">Balancim Falas</h3>
              <p className="text-zinc-500 font-medium leading-relaxed">Me çdo set prej 4 gomash vjen montimi dhe balancimi 3D gratis nga ekspertët tanë.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 🏁 Kategorite Parallax (Editorial Layout) */}
      <section className="py-32 max-w-[1400px] mx-auto px-6">
        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-16 text-center">Bli Sipas <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400 drop-shadow-lg">Sezonit</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {(siteContent?.categories && siteContent.categories.length === 3 ? siteContent.categories : [
            { tag: 'Verore',  name: 'Verë', query: 'summer', img: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80' },
            { tag: 'Dimërore', name: 'Dimër', query: 'winter', img: 'https://images.unsplash.com/photo-1549405615-54d9c7dd4a9c?auto=format&fit=crop&q=80' },
            { tag: 'All-Season', name: 'Mix',   query: 'all-season', img: 'https://images.unsplash.com/photo-1616012480717-fd9867059ca0?auto=format&fit=crop&q=80' }
          ]).map((season: any, i: number) => (
            <Link key={season.tag || i} to={`/shop?season=${season.query}`} className="group relative aspect-[3/4] overflow-hidden bg-black border border-white/5 rounded-2xl block">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10 opacity-90 group-hover:opacity-100 transition-opacity" />
              <img 
                src={season.img || [
                  'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1549405615-54d9c7dd4a9c?auto=format&fit=crop&q=80',
                  'https://images.unsplash.com/photo-1616012480717-fd9867059ca0?auto=format&fit=crop&q=80'
                ][i]}
                alt={season.tag}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[15s] ease-out group-hover:scale-110"
              />
              <div className="absolute top-0 right-0 p-8 z-20">
                <span className="font-serif italic text-6xl text-white/30 group-hover:text-red-500/50 transition-colors uppercase font-black tracking-widest">{`0${i+1}`}</span>
              </div>
              <div className="absolute bottom-8 left-8 z-20 w-full pr-8">
                <div className="w-12 h-1 bg-red-600 mb-4 transform -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500"></div>
                <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white drop-shadow-md mb-2">{season.tag}</h3>
                <div className="flex items-center justify-between mt-6">
                   <span className="text-sm font-bold tracking-[0.2em] uppercase text-zinc-400 group-hover:text-white transition-colors">Eksploro modelet</span>
                   <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-md group-hover:bg-red-600 group-hover:border-red-600 transition-all mr-12">
                     <ArrowRight size={16} />
                   </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 🗣️ Dëshmi (Testimonials) */}
      <section className="py-24 bg-gradient-to-b from-[#030303] to-[#0A0000] border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-red-900/10 rounded-full blur-[100px]"></div>
        <div className="max-w-[1400px] mx-auto px-6 relative z-10 text-center">
           <Quote size={48} className="text-red-600 mx-auto mb-8 opacity-50" />
           <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-16">Çfarë thonë <span className="text-red-500">Shoferët</span></h2>
           
           <div className={`grid grid-cols-1 ${siteContent?.testimonials?.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-2'} gap-8 max-w-4xl mx-auto text-left`}>
             {siteContent?.testimonials?.length > 0 ? (
               siteContent.testimonials.map((testim: any) => (
                 <div key={testim.id} className="bg-zinc-900/40 p-10 border border-white/5 rounded-xl hover:border-red-500/30 transition-colors">
                   <p className="text-lg text-zinc-300 font-medium italic mb-6 leading-relaxed">"{testim.text}"</p>
                   <div className="flex items-center gap-4">
                     {testim.image ? (
                       <img src={testim.image} alt={testim.name} className="w-12 h-12 rounded-full object-cover" />
                     ) : (
                       <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-xs font-black text-zinc-500">{testim.name.charAt(0)}</div>
                     )}
                     <div>
                       <h4 className="font-bold text-white uppercase tracking-wider text-sm">{testim.name}</h4>
                       <p className="text-zinc-500 text-xs uppercase tracking-widest mt-1">{testim.car}</p>
                     </div>
                   </div>
                 </div>
               ))
             ) : (
               <>
                 <div className="bg-zinc-900/40 p-10 border border-white/5 rounded-xl hover:border-red-500/30 transition-colors">
                   <p className="text-lg text-zinc-300 font-medium italic mb-6 leading-relaxed">"Michelin Pilot Sport që bleva ndryshuan rrënjësisht kapjen e veturës në kthesa. Shërbimi ishte fantastik dhe çmimi më i miri në treg."</p>
                   <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-zinc-800 rounded-full"></div>
                     <div>
                       <h4 className="font-bold text-white uppercase tracking-wider text-sm">Leart Hoxha</h4>
                       <p className="text-zinc-500 text-xs uppercase tracking-widest mt-1">Audi RS3</p>
                     </div>
                   </div>
                 </div>
                 
                 <div className="bg-zinc-900/40 p-10 border border-white/5 rounded-xl hover:border-red-500/30 transition-colors">
                   <p className="text-lg text-zinc-300 font-medium italic mb-6 leading-relaxed">"Porosia erdhi mbrenda ditës në Prizren. Paketa dhe garancia ishin aty. Profesionalizëm i vërtetë, do blej prap."</p>
                   <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-zinc-800 rounded-full"></div>
                     <div>
                       <h4 className="font-bold text-white uppercase tracking-wider text-sm">Blerim Gashi</h4>
                       <p className="text-zinc-500 text-xs uppercase tracking-widest mt-1">BMW M4</p>
                     </div>
                   </div>
                 </div>
               </>
             )}
           </div>
        </div>
      </section>

      {/* 📞 Kontakti & Info (Immersive Split) */}
      <section id="kontakti" className="border-t border-white/10 bg-[#050505]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
            {/* Form Side */}
            <div className="p-10 md:p-20 flex flex-col justify-center">
              <h2 className="text-5xl font-black uppercase tracking-tighter mb-4"><span className="text-red-500">Na</span> Kontaktoni</h2>
              <p className="text-zinc-400 mb-12">Kërkoni një model specific? Na shkruani dhe agjentët tanë do ju kthejnë përgjigje në kohë rekord.</p>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-[0.2em] text-zinc-500 mb-2">Emri</label>
                    <input type="text" className="w-full bg-zinc-950/50 border-b border-white/20 p-3 focus:outline-none focus:border-red-500 transition-colors text-white font-medium" placeholder="Emri Mbiemri" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-[0.2em] text-zinc-500 mb-2">Telefoni</label>
                    <input type="text" className="w-full bg-zinc-950/50 border-b border-white/20 p-3 focus:outline-none focus:border-red-500 transition-colors text-white font-medium" placeholder="+383 4X..." />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-[0.2em] text-zinc-500 mb-2">Mesazhi</label>
                  <textarea rows={4} className="w-full bg-zinc-950/50 border-b border-white/20 p-3 focus:outline-none focus:border-red-500 transition-colors text-white font-medium resize-none" placeholder="Çfarë model gomash po kërkoni?"></textarea>
                </div>
                <button type="button" className="bg-white text-black hover:bg-zinc-200 font-black uppercase tracking-[0.2em] text-sm px-10 py-5 w-full transition-all">Dërgo Mesazhin</button>
              </form>
            </div>
            
            {/* Info Side */}
            <div className="bg-red-900 border-l border-white/10 relative overflow-hidden flex flex-col justify-center p-10 md:p-20 text-white">
              <div 
                className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-20 transition-transform duration-[20s] hover:scale-110"
                style={{ backgroundImage: `url('${siteContent?.contactImage || "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80"}')` }}
              ></div>
              <div className="relative z-10 space-y-12">
                <div>
                  <h3 className="font-bold uppercase tracking-[0.2em] text-[10px] opacity-70 mb-2">Adresa Kryesore</h3>
                  <div className="flex items-start gap-4">
                    <MapPin className="shrink-0 mt-1" />
                    <p className="text-xl font-medium leading-relaxed" dangerouslySetInnerHTML={{ __html: siteContent?.contactInfo?.address?.replace(/\n/g, '<br/>') || 'Zona Industriale M9<br />Prishtinë, Republika e Kosovës<br />10000' }}></p>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-bold uppercase tracking-[0.2em] text-[10px] opacity-70 mb-2">Asistenca e Klientit</h3>
                  <div className="flex items-center gap-4 text-2xl font-black tracking-tight">
                    <Phone className="shrink-0" />
                    {siteContent?.contactInfo?.phone || '+383 49 123 456'}
                  </div>
                  <div className="flex items-center gap-4 text-lg mt-4 font-medium opacity-80">
                    <Mail className="shrink-0" size={20} />
                    {siteContent?.contactInfo?.email || 'info@premiumtires-ks.com'}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-bold uppercase tracking-[0.2em] text-[10px] opacity-70 mb-2">Orari</h3>
                  <div className="flex items-start gap-4">
                    <Clock className="shrink-0 mt-1 opacity-70" size={20} />
                    <p className="font-medium text-lg leading-relaxed opacity-90" dangerouslySetInnerHTML={{ __html: siteContent?.contactInfo?.hours?.replace(/\n/g, '<br/>') || '<span class="font-bold">E Hënë - E Shtunë</span><br/>08:00 - 18:00<br/><span class="text-white/60 text-sm">Të Dielën - Pushim</span>' }}></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}
