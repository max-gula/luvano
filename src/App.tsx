import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, ChevronRight, ChevronLeft, ArrowRight, Phone, Mail, MapPin, 
  Check, Info, Camera, Upload, Settings, Zap, Shield, Star,
  ArrowUpRight, Plus, Minus, Instagram, ShoppingCart, Layout,
  Sun, Wind, Tornado, ShieldCheck, Truck, CreditCard, Smartphone, Building, Clock
} from 'lucide-react';
import { Chatbot } from './components/Chatbot';
import { PERGOLA_MODELS, UPGRADES, BUDGET_BRACKETS } from './constants';
import { ViewState, PergolaRange, PergolaModel, Upgrade, CartUpgrade } from './types';

// --- Components ---

const FAQItem: React.FC<{ 
  question: string, 
  answer: string, 
  isOpen: boolean, 
  onToggle: () => void 
}> = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div 
      className={`group border border-white/5 transition-all duration-500 cursor-pointer overflow-hidden ${isOpen ? 'bg-white/5 border-white/20' : 'bg-zinc-900/20 hover:bg-zinc-900/40 hover:border-white/10'}`}
      onClick={onToggle}
    >
      <div className="p-4 sm:p-8 flex justify-between items-center">
        <h3 className={`text-base sm:text-lg transition-colors duration-300 ${isOpen ? 'text-white' : 'text-zinc-300 group-hover:text-white'}`}>{question}</h3>
        <div className={`transition-transform duration-500 ${isOpen ? 'rotate-180' : ''}`}>
          <Plus size={20} className={isOpen ? 'text-white' : 'text-zinc-500'} />
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="px-4 pb-4 sm:px-8 sm:pb-8 text-zinc-400 leading-relaxed text-sm">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Navbar = ({ currentView, setView, cartCount, hasVisitedConfigurator, onCartClick }: { 
  currentView: ViewState, 
  setView: (v: ViewState) => void,
  cartCount: number,
  hasVisitedConfigurator: boolean,
  onCartClick: () => void
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string, view: ViewState }[] = [
    { label: 'Our Pergolas', view: 'ranges' },
    { label: 'Upgrades', view: 'upgrades' },
    { label: 'Process', view: 'process' },
    { label: 'Projects', view: 'projects' },
  ];

  const handleCartClick = () => {
    onCartClick();
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full transition-all duration-500 z-[999] ${isScrolled ? 'bg-black/90 backdrop-blur-xl py-4 border-b border-white/5' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div 
            className="text-2xl font-semibold tracking-tighter cursor-pointer flex items-center gap-2"
            onClick={() => setView('home')}
          >
            <span className="serif italic">Luvano</span>
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-white mt-1">Outdoor</span>
          </div>

          <div className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <button 
                key={item.view}
                onClick={() => setView(item.view)}
                className={`nav-link ${currentView === item.view ? 'opacity-100' : ''}`}
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => setView('enquire')}
              className={`nav-link ${currentView === 'enquire' ? 'opacity-100' : ''}`}
            >
              Enquire
            </button>
            <motion.button 
              id="acquire-now-nav-button"
              key={`desktop-cart-${cartCount}`}
              animate={cartCount > 0 ? { scale: [1, 1.15, 1] } : {}}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              onClick={handleCartClick}
              className="btn-premium py-2 px-6 text-[10px] inline-flex items-center justify-center gap-4 min-w-[160px]"
            >
              <AnimatePresence mode="popLayout">
                {(cartCount > 0 || currentView === 'configurator' || hasVisitedConfigurator) && (
                  <motion.span
                    key="cart-icon"
                    initial={{ opacity: 0, x: -5, width: 0 }}
                    animate={{ opacity: 1, x: 0, width: 'auto' }}
                    exit={{ opacity: 0, x: -5, width: 0 }}
                    className="inline-flex items-center overflow-hidden"
                  >
                    <div className="relative mr-3">
                      <ShoppingCart size={13} className="fill-black" />
                    </div>
                  </motion.span>
                )}
              </AnimatePresence>
              <span className="whitespace-nowrap">Acquire Now</span>
            </motion.button>
          </div>

          <div className="lg:hidden flex items-center gap-4">
            <AnimatePresence>
              {(cartCount > 0 || currentView === 'configurator' || hasVisitedConfigurator) && (
                <motion.button
                  id="mobile-cart-button"
                  key={`mobile-cart-${cartCount}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: [1, 1.2, 1] }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  onClick={handleCartClick}
                  className="bg-white text-black px-3 h-10 flex items-center justify-center rounded-sm shadow-lg relative gap-2"
                >
                  <ShoppingCart size={16} className="fill-black" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Cart</span>
                </motion.button>
              )}
            </AnimatePresence>
            <button 
              id="mobile-menu-button"
              className="relative z-10 bg-black w-10 h-10 flex items-center justify-center border border-white/10 rounded-sm active:bg-zinc-900 transition-colors" 
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-black z-[1000] flex flex-col p-10 overflow-y-auto"
          >
            <div className="flex justify-end mb-10">
              <button onClick={() => setMobileMenuOpen(false)}><X size={32} /></button>
            </div>
            <div className="flex flex-col gap-8">
              {navItems.map((item) => (
                <button 
                  key={item.view}
                  onClick={() => { setView(item.view); setMobileMenuOpen(false); }}
                  className="text-4xl serif text-left hover:italic transition-all"
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={() => { setView('enquire'); setMobileMenuOpen(false); }}
                className="text-4xl serif text-left hover:italic transition-all"
              >
                Enquire
              </button>
              <div className="pt-8">
                <button 
                  onClick={() => { setView('configurator'); setMobileMenuOpen(false); }}
                  className="w-full py-6 bg-white text-black text-xl uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-6"
                >
                  {cartCount > 0 && <ShoppingCart size={24} className="fill-black" />}
                  <span>Acquire Now</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Footer = ({ setView }: { setView: (v: ViewState) => void }) => (
  <footer className="bg-zinc-950 pt-32 pb-16 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
        <div className="col-span-1 md:col-span-2">
          <div className="text-3xl font-semibold tracking-tighter mb-8">
            <span className="serif italic">Luvano</span>
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-white ml-2">Outdoor</span>
          </div>
          <p className="text-zinc-500 max-w-sm leading-relaxed mb-8">
            Architectural outdoor systems designed for the modern Australian lifestyle. Engineered for longevity, installed with precision.
          </p>
          <div className="flex gap-4">
            <a 
              href="https://www.instagram.com/luvano.au/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 cursor-pointer transition-colors"
            >
              <Instagram size={18} className="text-white" />
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold mb-8">Navigation</h4>
          <ul className="space-y-4">
            <li><button onClick={() => setView('ranges')} className="text-zinc-500 hover:text-white transition-colors text-sm">Our Pergolas</button></li>
            <li><button onClick={() => setView('upgrades')} className="text-zinc-500 hover:text-white transition-colors text-sm">Upgrades</button></li>
            <li><button onClick={() => setView('process')} className="text-zinc-500 hover:text-white transition-colors text-sm">Our Process</button></li>
            <li><button onClick={() => setView('projects')} className="text-zinc-500 hover:text-white transition-colors text-sm">Projects</button></li>
            <li><button onClick={() => setView('warranty')} className="text-zinc-500 hover:text-white transition-colors text-sm">Warranty</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold mb-8">Contact</h4>
          <ul className="space-y-4">
            <li className="text-zinc-500 text-sm flex items-center gap-3"><Phone size={14} /> <a href="tel:0491124500" className="hover:text-white transition-colors">0491124500</a></li>
            <li className="text-zinc-500 text-sm flex items-center gap-3"><Mail size={14} /> <a href="mailto:contact@luvanooutdoor.com" className="hover:text-white transition-colors">contact@luvanooutdoor.com</a></li>
            <li className="text-zinc-500 text-sm flex items-center gap-3"><MapPin size={14} /> Australia</li>
          </ul>
        </div>
      </div>

      <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="text-zinc-600 text-[10px] uppercase tracking-widest">
          © 2026 Luvano Pty Ltd. All Rights Reserved.
        </p>
        <div className="flex gap-8">
          <button onClick={() => setView('privacy')} className="text-zinc-600 hover:text-white transition-colors text-[10px] uppercase tracking-widest">Privacy Policy</button>
          <button onClick={() => setView('terms')} className="text-zinc-600 hover:text-white transition-colors text-[10px] uppercase tracking-widest">Terms of Service</button>
          <button onClick={() => setView('warranty')} className="text-zinc-600 hover:text-white transition-colors text-[10px] uppercase tracking-widest">Warranty</button>
        </div>
      </div>
    </div>
  </footer>
);

// --- Pages ---

const HomePage = ({ setView, onSelectRange, cartCount }: { 
  setView: (v: ViewState) => void, 
  onSelectRange: (r: PergolaRange) => void,
  cartCount: number
}) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [standardImageIdx, setStandardImageIdx] = useState(0);
  const [autoPlayDelay, setAutoPlayDelay] = useState(5000);

  const standardImages = [
    "https://i.postimg.cc/L5X2tNBk/88845c8b-4d2c-467d-8c4d-0a57c9d1bcfd.png",
    "https://i.postimg.cc/YCszkM3j/d3a388e2-e9d4-42dd-a7bb-2cc96aef2aaa.png",
    "https://i.postimg.cc/0QqWR9kW/d38ab587-ec32-42bb-b032-8f5e7ea52c7a.png"
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setStandardImageIdx(prev => (prev === standardImages.length - 1 ? 0 : prev + 1));
      setAutoPlayDelay(5000);
    }, autoPlayDelay);
    return () => clearTimeout(timer);
  }, [standardImageIdx, autoPlayDelay, standardImages.length]);

  const handleManualChange = (newIdx: number) => {
    setStandardImageIdx(newIdx);
    setAutoPlayDelay(2000);
  };

  const faqs = [
    {
      q: "What is the lead time for a Luvano system?",
      a: "Our standard lead time is 8 to 12 weeks from design approval to installation, depending on the complexity of the project and current demand."
    },
    {
      q: "Do I need a permit for my pergola?",
      a: "In many cases, our systems fall under exempt development. However, requirements vary by local council. We provide full architectural drawings to assist with any necessary applications."
    },
    {
      q: "Are Luvano pergolas completely waterproof?",
      a: "Yes, when the louvers are closed, our integrated gutter system efficiently channels water away, keeping your outdoor space dry even in heavy rain."
    },
    {
      q: "Can the systems be customized to fit any space?",
      a: "Absolutely. While we have standard sizes, our architectural systems can be custom-engineered to suit your specific site requirements and aesthetic vision."
    },
    {
      q: "What maintenance is required?",
      a: "Our marine-grade aluminium and high-quality finishes require minimal maintenance, typically just a simple wash with soapy water every few months to maintain their appearance."
    },
    {
      q: "Are the smart features easy to use?",
      a: "Yes, our systems integrate seamlessly with smartphone apps and home automation systems, allowing you to control louvers, lighting, and blinds with a single touch."
    },
    {
      q: "What is the warranty on a Luvano system?",
      a: "We provide a comprehensive 10-year structural warranty and a 5-year warranty on motors and electronic components, ensuring long-term peace of mind."
    },
    {
      q: "Can I install the system myself?",
      a: "Yes, we offer a DIY Supply Only option for experienced builders or homeowners. We provide detailed installation guides and technical support throughout the process."
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.postimg.cc/y8rJXxGy/b572a21e-7d7a-4f27-99cf-a375b080a8a9-(1).png" 
            alt="Premium Pergola" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <h1 className="text-3xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[0.9] font-serif mb-8 max-w-4xl">
              Architectural Pergolas Designed for <span className="italic text-timber">Modern Outdoor Living</span>
            </h1>
            <p className="text-base md:text-xl text-zinc-400 max-w-2xl mb-12 leading-relaxed">
              Designed, supplied and installed across Australia. Engineered aluminium systems built for longevity and architectural integration.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 items-start justify-start">
              <button onClick={() => setView('ranges')} className="btn-premium w-full sm:w-auto">Explore Our Range</button>
              <button onClick={() => setView('enquire')} className="btn-outline w-full sm:w-auto">Request a Site Consultation</button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Revolving Gold Banner */}
      <div className="bg-[#B8860B] py-3 overflow-hidden border-y border-white/10 relative z-10">
        <motion.div 
          className="flex whitespace-nowrap"
          animate={{ x: [0, -1000] }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        >
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-[10px] uppercase tracking-[0.4em] font-bold text-black px-8 flex items-center gap-12">
              <span className="flex items-center gap-3 text-white"><Zap size={14} className="fill-white" /> Flash Sale: 30% Off All Pergolas</span>
              <span className="flex items-center gap-3 text-white"><Truck size={14} /> Free Delivery Victoria Wide</span>
              <span className="flex items-center gap-3"><Sun size={14} /> Sun Protection</span>
              <span className="flex items-center gap-3"><ShieldCheck size={14} /> 10 Year Warranty</span>
              <span className="flex items-center gap-3"><Wind size={14} /> Wind Rating</span>
              <span className="flex items-center gap-3"><Tornado size={14} /> Cyclone Rated</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Value Proposition */}
      <section className="py-32 bg-white text-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="order-1">
              <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 font-semibold mb-6 block">The Luvano Standard</span>
              <h2 className="text-4xl md:text-5xl serif leading-tight mb-8">Engineering excellence meets architectural vision.</h2>
              <p className="text-zinc-600 text-lg mb-12 leading-relaxed max-w-xl">
                We don't just build pergolas; we create outdoor environments that enhance your lifestyle and increase your property value. Our systems are engineered specifically for the Australian climate.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mt-16 pt-12 border-t border-zinc-100">
                <div className="flex gap-5">
                  <div className="w-12 h-12 bg-zinc-50 flex items-center justify-center shrink-0">
                    <Shield size={22} className="text-zinc-900" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-2 uppercase text-[11px] tracking-widest">Engineered Aluminium</h4>
                    <p className="text-sm text-zinc-500 leading-relaxed">Marine-grade durability with zero maintenance required.</p>
                  </div>
                </div>
                <div className="flex gap-5">
                  <div className="w-12 h-12 bg-zinc-50 flex items-center justify-center shrink-0">
                    <Layout size={22} className="text-zinc-900" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-2 uppercase text-[11px] tracking-widest">Architectural Integration</h4>
                    <p className="text-sm text-zinc-500 leading-relaxed">Designed to complement your home's existing aesthetic.</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setView('configurator')} 
                className="mt-16 w-full lg:w-auto px-12 py-5 bg-black text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-zinc-800 transition-all flex items-center justify-center gap-6 cursor-pointer"
              >
                {cartCount > 0 && <ShoppingCart size={14} className="fill-white" />}
                <span>Acquire Now</span>
              </button>
            </div>
            
            <div className="order-2 relative aspect-[4/5] bg-zinc-100 overflow-hidden group">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img 
                  key={standardImageIdx}
                  src={standardImages[standardImageIdx]} 
                  alt="Engineering Excellence" 
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ 
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.4 }
                  }}
                  className="w-full h-full object-cover"
                  draggable={false}
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
              
              {/* Navigation Buttons */}
              <div className="absolute inset-0 flex items-center justify-between px-4 pointer-events-none">
                <button 
                  onClick={() => handleManualChange(standardImageIdx === 0 ? standardImages.length - 1 : standardImageIdx - 1)}
                  className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-black hover:bg-white transition-all pointer-events-auto"
                  title="Previous image"
                >
                  <ChevronLeft size={24} />
                </button>
                <button 
                  onClick={() => handleManualChange(standardImageIdx === standardImages.length - 1 ? 0 : standardImageIdx + 1)}
                  className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-black hover:bg-white transition-all pointer-events-auto"
                  title="Next image"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
              
              <div className="absolute top-8 left-8">
                <div className="flex gap-2">
                  {standardImages.map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-1 transition-all duration-500 ${i === standardImageIdx ? 'w-8 bg-black' : 'w-4 bg-black/20'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Ranges */}
      <section className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-24">
            <div>
              <span className="section-label">Our Collections</span>
              <h2 className="text-6xl serif">The Range</h2>
            </div>
            <button onClick={() => setView('ranges')} className="nav-link mb-2 flex items-center gap-2">
              View All Specifications <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PERGOLA_MODELS.map((model, idx) => (
              <motion.div 
                key={model.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer"
                onClick={() => onSelectRange(model.id)}
              >
                <div className="aspect-[3/4] bg-zinc-900 mb-8 overflow-hidden relative">
                  <img 
                    src={model.imageUrl || `https://picsum.photos/seed/${model.id}/600/800`} 
                    alt={model.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="flex flex-col gap-1 mb-2">
                      <span className="text-[10px] uppercase tracking-widest text-timber font-bold">Starting from ${model.sizes[0].price.toLocaleString()}</span>
                      <span className="text-[9px] text-[#B8860B] line-through opacity-80">
                        ${Math.round(model.sizes[0].price * 1.3).toLocaleString()}
                      </span>
                    </div>
                    <h3 className="text-3xl serif">{model.name}</h3>
                  </div>
                </div>
                <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                  {model.tagline}. {model.description.split('.')[0]}.
                </p>
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold group-hover:gap-4 transition-all">
                  Explore {model.id} <ChevronRight size={12} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 sm:py-32 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-10 sm:mb-20">
            <span className="section-label">Common Enquiries</span>
            <h2 className="text-4xl sm:text-5xl serif">Frequently Asked <span className="italic">Questions</span></h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            {faqs.map((faq, idx) => (
              <FAQItem 
                key={idx} 
                question={faq.q} 
                answer={faq.a} 
                isOpen={activeFaq === idx}
                onToggle={() => setActiveFaq(activeFaq === idx ? null : idx)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.postimg.cc/tJ868rk4/a0c22283-5613-4509-8dbb-ebadb30a43d8.png" 
            alt="Outdoor Experience" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-5xl md:text-7xl serif mb-12 max-w-4xl mx-auto leading-tight">
            Ready to transform your <span className="italic">outdoor experience?</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button onClick={() => setView('enquire')} className="btn-premium">Request Consultation</button>
            <button onClick={() => setView('configurator')} className="btn-outline">Configure & Price</button>
          </div>
        </div>
      </section>
    </div>
  );
};

const RangesPage = ({ setView, selectedRange, onConfigureRange }: { setView: (v: ViewState) => void, selectedRange: PergolaRange | null, onConfigureRange: (r: PergolaRange, sizeIdx?: number) => void }) => {
  useEffect(() => {
    if (selectedRange) {
      const element = document.getElementById(`range-${selectedRange}`);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 200);
      }
    }
  }, [selectedRange]);

  return (
    <div className="pt-40 pb-32">
      <div className="max-w-7xl mx-auto px-6">
        <span className="section-label">Architectural Collections</span>
        <h1 className="text-4xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[0.9] font-serif mb-12 lg:mb-20">Our Pergola <span className="italic">Ranges</span></h1>

        <div className="space-y-24 lg:space-y-32">
          {PERGOLA_MODELS.map((model, idx) => (
            <div 
              key={model.id} 
              id={`range-${model.id}`}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center scroll-mt-32 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className={idx % 2 !== 0 ? 'lg:order-2' : ''}>
                <div className="aspect-video lg:aspect-[4/3] bg-zinc-900 overflow-hidden relative">
                  <img 
                    src={model.imageUrl || `https://picsum.photos/seed/${model.id}-lifestyle/1000/1250`} 
                    alt={model.name} 
                    className="w-full h-full object-cover opacity-90"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className={idx % 2 !== 0 ? 'lg:order-1' : ''}>
                <span className="text-timber text-[11px] uppercase tracking-[0.3em] mb-4 block font-bold">{model.position}</span>
                <h2 className="text-4xl lg:text-6xl serif mb-4">{model.name}</h2>
                <p className="text-zinc-400 text-base lg:text-lg mb-6 leading-relaxed">
                  {model.description}
                </p>
                
                <div className="grid grid-cols-2 gap-8 lg:gap-12 mb-8">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 mb-4 lg:mb-6">Key Features</h4>
                    <ul className="space-y-2 lg:space-y-4">
                      {model.features.map(f => (
                        <li key={f} className="text-sm flex items-center gap-3">
                          <Check size={14} className="text-zinc-500" /> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 mb-4 lg:mb-6">Specifications</h4>
                    <ul className="space-y-2 lg:space-y-4">
                      <li className="text-sm"><span className="text-zinc-500">Height:</span> {model.height}</li>
                      <li className="text-sm"><span className="text-zinc-500">Colours:</span> {model.colors.join(', ')}</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-zinc-900/50 p-6 border border-white/5">
                  <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 mb-4">Pricing (Includes Installation)</h4>
                  <div className="space-y-2">
                    {model.sizes.map((size, sIdx) => (
                      <button 
                        key={size.dimensions} 
                        onClick={() => onConfigureRange(model.id as PergolaRange, sIdx)}
                        className="w-full flex justify-between items-center py-4 px-4 -mx-4 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors text-left group"
                      >
                        <div className="flex items-center gap-4">
                          <span className="text-lg serif group-hover:text-timber transition-colors">{size.dimensions}m System</span>
                          {size.permitRequired && (
                            <span className="text-[9px] uppercase tracking-widest text-zinc-500">Permit Required</span>
                          )}
                        </div>
                        <div className="text-right">
                          <span className="text-xl font-light block">${size.price.toLocaleString()}</span>
                          <span className="block text-[11px] text-[#B8860B] line-through opacity-80 mt-0.5">
                            ${Math.round(size.price * 1.3).toLocaleString()}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                
                <button onClick={() => onConfigureRange(model.id as PergolaRange)} className="btn-premium w-full mt-8">Configure {model.id}</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const UpgradesPage = ({ 
  setView, 
  cartUpgrades, 
  setCartUpgrades, 
  onAutoSelectRange 
}: { 
  setView: (v: ViewState) => void, 
  cartUpgrades: CartUpgrade[],
  setCartUpgrades: React.Dispatch<React.SetStateAction<CartUpgrade[]>>,
  onAutoSelectRange?: (range: PergolaRange) => void
}) => {
  const [animatingItems, setAnimatingItems] = useState<{id: string, x: number, y: number}[]>([]);
  const [lastAdded, setLastAdded] = useState<string | null>(null);
  const [localSelectedSizes, setLocalSelectedSizes] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    UPGRADES.forEach(u => {
      if (u.modelPricing) {
        // Try to find 3m x 2.5m
        let found = '';
        Object.values(u.modelPricing).forEach(m => {
          if (!m.notCompatible && m.sizes) {
            const s = m.sizes.find(sz => sz.dimensions === '3m x 2.5m');
            if (s) found = s.dimensions;
          }
        });
        
        if (!found) {
          // Fallback to first available size across all models
          Object.values(u.modelPricing).forEach(m => {
            if (!m.notCompatible && m.sizes && m.sizes.length > 0 && !found) {
              found = m.sizes[0].dimensions;
            }
          });
        }
        
        if (found) {
          initial[u.id] = found;
        }
      }
    });
    return initial;
  });

  useEffect(() => {
    if (lastAdded) {
      const timer = setTimeout(() => setLastAdded(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [lastAdded]);

  const handleAddToCart = (e: React.MouseEvent, upgradeId: string) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    
    // Find the best target (mobile or desktop)
    const mobileCart = document.getElementById('mobile-cart-button');
    const mobileMenu = document.getElementById('mobile-menu-button');
    const desktopTarget = document.getElementById('acquire-now-nav-button');
    
    const target = (window.innerWidth < 1024) 
      ? (mobileCart || mobileMenu) 
      : desktopTarget;
    
    if (target) {
      const animId = Math.random().toString(36).substr(2, 9);
      setAnimatingItems(prev => [...prev, { id: animId, x: rect.left, y: rect.top }]);
      
      // Determine size index
      let sizeIdx = 0;
      if (localSelectedSizes[upgradeId] !== undefined) {
        const upgrade = UPGRADES.find(u => u.id === upgradeId);
        if (upgrade?.modelPricing) {
          Object.values(upgrade.modelPricing).forEach(m => {
            if (!m.notCompatible && m.sizes) {
              const idx = m.sizes.findIndex(s => s.dimensions === localSelectedSizes[upgradeId]);
              if (idx !== -1) sizeIdx = idx;
            }
          });
        }
      }

      // Add to state
      setCartUpgrades(prev => {
        const existing = prev.find(u => u.id === upgradeId && u.sizeIdx === sizeIdx);
        if (existing) {
          return prev.map(u => (u.id === upgradeId && u.sizeIdx === sizeIdx) ? { ...u, quantity: u.quantity + 1 } : u);
        } else {
          return [...prev, { id: upgradeId, sizeIdx, quantity: 1 }];
        }
      });
      
      setLastAdded(upgradeId);

      // Auto-select Monaco for glass doors
      if (upgradeId === 'glass-doors' && onAutoSelectRange) {
        onAutoSelectRange('Monaco');
      }

      // Remove animation element after it finishes
      setTimeout(() => {
        setAnimatingItems(prev => prev.filter(item => item.id !== animId));
      }, 1000);
    }
  };

  const getUpgradeQuantity = (id: string) => {
    return cartUpgrades.filter(u => u.id === id).reduce((acc, u) => acc + u.quantity, 0);
  };

  const isUpgradeInCart = (id: string) => {
    return cartUpgrades.some(u => u.id === id);
  };

  return (
    <div className="pt-40 pb-32 relative">
      <AnimatePresence>
        {lastAdded && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed bottom-10 left-1/2 z-[100] w-full max-w-md px-6"
          >
            <div className="bg-white text-black p-4 flex items-center justify-between shadow-2xl border border-black/10">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-black text-white flex items-center justify-center">
                  <Check size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold">Added to Configuration</p>
                  <p className="text-sm serif">{UPGRADES.find(u => u.id === lastAdded)?.name}</p>
                </div>
              </div>
              <button 
                onClick={() => setView('cart')}
                className="text-[10px] uppercase tracking-widest font-bold border-b border-black hover:opacity-60 transition-opacity"
              >
                View Summary
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {animatingItems.map(item => {
          const mobileCart = document.getElementById('mobile-cart-button');
          const mobileMenu = document.getElementById('mobile-menu-button');
          const desktopTarget = document.getElementById('acquire-now-nav-button');
          
          const target = (window.innerWidth < 1024) 
            ? (mobileCart || mobileMenu) 
            : desktopTarget;
          
          if (!target) return null;
          const targetRect = target.getBoundingClientRect();
          
          return (
            <motion.div
              key={item.id}
              initial={{ x: item.x, y: item.y, opacity: 1, scale: 1 }}
              animate={{ 
                x: targetRect.left + targetRect.width / 2, 
                y: targetRect.top + targetRect.height / 2,
                opacity: 0,
                scale: 0.5
              }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
              className="fixed z-[100] text-white pointer-events-none"
              style={{ left: 0, top: 0 }}
            >
              <ShoppingCart size={24} className="bg-white text-black rounded-full p-1 shadow-lg" />
            </motion.div>
          );
        })}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-12 lg:mb-24">
          <span className="section-label">Experience Enhancements</span>
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[0.9] font-serif mb-4 lg:mb-8">Outdoor <span className="italic">Upgrades</span></h1>
          <p className="text-lg lg:text-xl text-zinc-400 leading-relaxed">
            Elevate your outdoor environment with our curated selection of architectural enhancements. Designed for seamless integration with the Luvano range.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {UPGRADES.map((upgrade) => (
            <div key={upgrade.id} className="bg-zinc-900/30 border border-white/5 flex flex-col group overflow-hidden">
              {upgrade.imageUrl ? (
                <div className="h-40 sm:h-64 overflow-hidden">
                  <img 
                    src={upgrade.imageUrl} 
                    alt={upgrade.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : (
                <div className="h-40 sm:h-64 bg-zinc-900/50 flex items-center justify-center">
                  {upgrade.id === 'fan' && <Zap size={32} className="text-zinc-800" />}
                  {upgrade.id === 'heater' && <Zap size={32} className="text-zinc-800" />}
                  {upgrade.id === 'glass-doors' && <Shield size={32} className="text-zinc-800" />}
                  {upgrade.id === 'blinds' && <Settings size={32} className="text-zinc-800" />}
                  {upgrade.id === 'plantation' && <Shield size={32} className="text-zinc-800" />}
                </div>
              )}
              <div className="p-6 lg:p-10 flex flex-col flex-grow">
                <div className="mb-4 lg:mb-6 hidden sm:block">
                  {upgrade.id === 'fan' && <Zap size={24} className="text-timber" />}
                  {upgrade.id === 'heater' && <Zap size={24} className="text-timber" />}
                  {upgrade.id === 'glass-doors' && <Shield size={24} className="text-timber" />}
                  {upgrade.id === 'blinds' && <Settings size={24} className="text-timber" />}
                  {upgrade.id === 'plantation' && <Shield size={24} className="text-timber" />}
                </div>
                <h3 className="text-xl lg:text-2xl serif mb-2 lg:mb-4">{upgrade.name}</h3>
                <p className="text-zinc-500 text-xs lg:text-sm mb-6 lg:mb-8 flex-grow hidden sm:block">{upgrade.description}</p>
                
                {/* Size Selection for Upgrades */}
                {upgrade.modelPricing && (
                  <div className="mb-6">
                    <p className="text-[9px] uppercase tracking-widest text-zinc-500 mb-3">Select Size</p>
                    <div className="flex flex-wrap gap-2">
                      {(() => {
                        // Get all unique sizes across compatible models
                        const allSizes: { dimensions: string, price: number, index: number }[] = [];
                        Object.values(upgrade.modelPricing).forEach(m => {
                          if (!m.notCompatible && m.sizes) {
                            m.sizes.forEach((s, idx) => {
                              if (!allSizes.find(as => as.dimensions === s.dimensions)) {
                                allSizes.push({ ...s, index: idx });
                              }
                            });
                          }
                        });
                        
                        return allSizes.map((s) => (
                          <button
                            key={s.dimensions}
                            onClick={() => setLocalSelectedSizes(prev => ({ ...prev, [upgrade.id]: s.dimensions }))}
                            className={`px-3 py-1.5 text-[9px] border transition-all ${
                              localSelectedSizes[upgrade.id] === s.dimensions || 
                              (!localSelectedSizes[upgrade.id] && s.index === 0)
                                ? 'bg-white text-black border-white' 
                                : 'border-white/10 hover:border-white/30 text-white'
                            }`}
                          >
                            {s.dimensions}
                          </button>
                        ));
                      })()}
                    </div>
                  </div>
                )}

                <div className="pt-6 lg:pt-8 border-t border-white/5 flex justify-between items-center gap-4">
                  <div className="flex flex-col">
                    <span className="text-zinc-400 text-[10px] uppercase tracking-widest">From</span>
                    <span className="text-xl lg:text-2xl font-light">
                      ${(() => {
                        if (upgrade.price !== undefined) return upgrade.price.toLocaleString();
                        if (upgrade.modelPricing) {
                          const selectedDims = localSelectedSizes[upgrade.id];
                          
                          // Find price for selected dimensions
                          let price: number | null = null;
                          Object.values(upgrade.modelPricing).forEach(m => {
                            if (!m.notCompatible && m.sizes) {
                              if (selectedDims) {
                                const s = m.sizes.find(sz => sz.dimensions === selectedDims);
                                if (s) price = s.price;
                              } else if (m.sizes[0]) {
                                price = m.sizes[0].price;
                              }
                            }
                          });

                          if (price !== null) return (price as number).toLocaleString();

                          const prices: number[] = [];
                          Object.values(upgrade.modelPricing).forEach(m => {
                            if (!m.notCompatible && m.sizes) {
                              m.sizes.forEach(s => prices.push(s.price));
                            }
                          });
                          return prices.length > 0 ? Math.min(...prices).toLocaleString() : '0';
                        }
                        return '0';
                      })()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {isUpgradeInCart(upgrade.id) && (
                      <div className="bg-white/10 px-3 py-2 border border-white/10 flex items-center gap-2">
                        <span className="text-[10px] font-bold text-white">x{getUpgradeQuantity(upgrade.id)}</span>
                      </div>
                    )}
                    <motion.button 
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => handleAddToCart(e, upgrade.id)}
                      className={`px-4 py-2 text-[9px] lg:text-[10px] uppercase tracking-widest font-bold transition-all border ${
                        isUpgradeInCart(upgrade.id) 
                          ? 'bg-white text-black border-white' 
                          : 'border-white/20 hover:border-white text-white'
                      }`}
                    >
                      {isUpgradeInCart(upgrade.id) ? 'Add More' : 'Add to Cart'}
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          <div className="hidden sm:flex bg-zinc-900/10 border border-dashed border-white/10 p-10 flex-col justify-center items-center text-center">
            <h3 className="text-2xl serif mb-4">Custom Solutions</h3>
            <p className="text-zinc-600 text-sm mb-8">
              Bi-fold plantation shutters, fixed wall panels, and RGB lighting systems.
            </p>
            <button onClick={() => setView('enquire')} className="text-[11px] uppercase tracking-widest font-bold border-b border-white/20 pb-1 hover:border-white transition-all">
              Enquire for Custom
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProcessPage = () => {
  const steps = [
    { 
      title: 'Select Model', 
      desc: 'Choose the architectural range that best suits your home and lifestyle requirements.'
    },
    { 
      title: 'Submit Details', 
      desc: 'Provide project specifics including location, site photos, and budget expectations.'
    },
    { 
      title: 'Project Consultation', 
      desc: 'A comprehensive review and on-site assessment to ensure perfect alignment with our systems and finalise engineering requirements.'
    },
    { 
      title: 'Installation', 
      desc: 'Our specialist teams execute the installation with precision and minimal disruption.',
      imageUrl: 'https://i.postimg.cc/Bb3JgqPj/f25b4caf-028d-489b-914c-e6a23b187f12.png'
    },
  ];

  return (
    <div className="pt-40 pb-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-24">
          <span className="section-label">Our Methodology</span>
          <h1 className="heading-display mb-8">The <span className="italic">Process</span></h1>
          <p className="text-zinc-400 text-xl leading-relaxed">
            A structured, professional approach to delivering Australia's most refined outdoor living systems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          {/* Preparation Steps */}
          <div className="lg:col-span-4 space-y-16">
            <div className="space-y-16 relative">
              <div className="absolute left-[15px] top-8 bottom-8 w-[1px] bg-white/5" />
              {steps.slice(0, 3).map((step, idx) => (
                <div key={idx} className="relative pl-12">
                  <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-black border border-white/10 flex items-center justify-center text-[10px] font-bold text-zinc-500 z-10">
                    0{idx + 1}
                  </div>
                  <h3 className="text-xl serif mb-3">{step.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Installation Step */}
          <div className="lg:col-span-8">
            <div className="relative">
              <div className="mb-12">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center text-[12px] font-bold">
                    04
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-timber font-bold">Final Phase</span>
                </div>
                <h2 className="text-5xl serif mb-8">{steps[3].title}</h2>
                <p className="text-zinc-400 text-lg leading-relaxed max-w-2xl mb-12">
                  {steps[3].desc}
                </p>
              </div>
              <div className="aspect-[16/9] bg-zinc-900 overflow-hidden border border-white/5">
                <img 
                  src={steps[3].imageUrl} 
                  alt="Installation Process" 
                  className="w-full h-full object-cover opacity-80 transition-transform duration-1000 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="mt-12 grid grid-cols-2 gap-12 border-t border-white/5 pt-12">
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 mb-4">Precision</h4>
                  <p className="text-sm text-zinc-400">Laser-leveled installation ensuring perfect structural alignment.</p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 mb-4">Efficiency</h4>
                  <p className="text-sm text-zinc-400">Most residential systems installed within 2-3 business days.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProjectsPage = ({ onSelectRange }: { onSelectRange: (r: PergolaRange) => void }) => {
  const projects = [
    { 
      title: 'Yarra Valley', 
      type: 'Monaco Integration', 
      tags: [],
      imageUrl: 'https://i.postimg.cc/Qd2gd1Zz/f6c12f89-ff28-490d-b89b-f72be70890e7.png',
      linkTo: 'Monaco' as PergolaRange
    },
    { 
      title: 'Brighton Poolside', 
      type: 'Amalfi Smart System', 
      tags: [], 
      imageUrl: 'https://i.postimg.cc/fybf9zMJ/20aa9310-175b-4fcf-9f36-50ec31d79185.png',
      linkTo: 'Amalfi' as PergolaRange 
    },
    { 
      title: 'Mornington Coastal', 
      type: 'Santorini Range', 
      tags: [], 
      imageUrl: 'https://i.postimg.cc/pXYYLpXB/cf74af1a-1fc6-4e1a-83bb-f78d1fa9bddc.png',
      linkTo: 'Santorini' as PergolaRange 
    },
    { 
      title: 'South Yarra Penthouse', 
      type: 'Monaco Custom', 
      tags: [], 
      imageUrl: 'https://i.postimg.cc/pV31Fhvj/3fdb8ca9-164b-45cd-ace0-807be3aedd4c.png',
      linkTo: 'Monaco' as PergolaRange 
    },
  ];

  return (
    <div className="pt-40 pb-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12 lg:mb-20">
          <div>
            <span className="section-label">Portfolio</span>
            <h1 className="text-4xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[0.9] font-serif">Recent <span className="italic">Projects</span></h1>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
              onClick={() => project.linkTo && onSelectRange(project.linkTo)}
            >
              <div className="aspect-[16/10] bg-zinc-900 overflow-hidden mb-8 relative">
                <img 
                  src={project.imageUrl || `https://picsum.photos/seed/project-arch-${idx}/1200/750`} 
                  alt={project.title} 
                  className="w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl serif mb-2">{project.title}</h3>
                  <p className="text-zinc-500 text-sm uppercase tracking-widest">{project.type}</p>
                </div>
                <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                  <ArrowUpRight size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const EnquirePage = ({ prefilledNotes = '' }: { prefilledNotes?: string }) => {
  const [submitted, setSubmitted] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [notes, setNotes] = useState(prefilledNotes);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setNotes(prefilledNotes);
  }, [prefilledNotes]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files) {
      const newFiles = Array.from(e.dataTransfer.files);
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-40 pb-32 min-h-screen flex items-center justify-center">
        <div className="max-w-xl text-center px-6">
          <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-10">
            <Check size={40} className="text-white" />
          </div>
          <h2 className="text-4xl serif mb-6">Enquiry Received</h2>
          <p className="text-zinc-400 text-lg leading-relaxed mb-12">
            Thank you for your interest in Luvano Outdoor. Our architectural consultants will review your project details and contact you within 24-48 hours for a phone qualification.
          </p>
          <button onClick={() => window.location.reload()} className="btn-premium">Return Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-40 pb-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <span className="section-label">Project Initiation</span>
            <h1 className="heading-display mb-12">Request a <span className="italic">Consultation</span></h1>
            <p className="text-zinc-400 text-lg leading-relaxed mb-12">
              To maintain our standard of excellence, site consultations are reserved for qualified projects that align with our architectural systems. Please provide detailed information to assist our review process.
            </p>
            
            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-10 h-10 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Info size={18} className="text-zinc-500" />
                </div>
                <div>
                  <h4 className="font-bold mb-2">Qualification Process</h4>
                  <p className="text-sm text-zinc-500">All enquiries undergo a phone qualification before a site visit is scheduled.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-10 h-10 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Camera size={18} className="text-zinc-500" />
                </div>
                <div>
                  <h4 className="font-bold mb-2">Photo Documentation</h4>
                  <p className="text-sm text-zinc-500">Uploading site photos significantly accelerates the architectural review phase.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-10 md:p-16">
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-2 block">Full Name</label>
                  <input type="text" required className="input-premium" placeholder="John Smith" />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-2 block">Email Address</label>
                  <input type="email" required className="input-premium" placeholder="john@example.com" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-2 block">Phone Number</label>
                  <input type="tel" required className="input-premium" placeholder="0400 000 000" />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-2 block">Suburb</label>
                  <input type="text" required className="input-premium" placeholder="Melbourne" />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-4 block">Project Budget (Mandatory)</label>
                <div className="grid grid-cols-2 gap-4">
                  {BUDGET_BRACKETS.map(bracket => (
                    <label key={bracket} className="relative cursor-pointer group">
                      <input type="radio" name="budget" required className="peer sr-only" />
                      <div className="p-4 border border-white/10 text-center text-sm transition-all peer-checked:bg-white peer-checked:text-black group-hover:border-white/30">
                        {bracket}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-4 block">Site Photos (Optional)</label>
                <div 
                  className="border-2 border-dashed border-white/10 p-10 text-center cursor-pointer hover:border-white/30 transition-all relative"
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input 
                    type="file" 
                    multiple 
                    accept="image/*" 
                    className="hidden" 
                    ref={fileInputRef}
                    onChange={handleFileChange}
                  />
                  <Upload size={24} className="mx-auto mb-4 text-zinc-500" />
                  <p className="text-xs text-zinc-500">Click to upload or drag and drop photos of your outdoor space</p>
                </div>

                {files.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4 mt-6">
                    {files.map((file, idx) => (
                      <div key={idx} className="relative aspect-square group">
                        <img 
                          src={URL.createObjectURL(file)} 
                          alt={`Preview ${idx}`} 
                          className="w-full h-full object-cover border border-white/10"
                        />
                        <button 
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFile(idx);
                          }}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-4 block">Project Notes</label>
                <textarea 
                  className="input-premium min-h-[120px] py-4 resize-none" 
                  placeholder="Tell us more about your vision, specific requirements, or any questions you have..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                ></textarea>
              </div>

              <button type="submit" className="btn-premium w-full">Submit Project Details</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

const ConfiguratorPage = ({ 
  initialRange, 
  initialSizeIdx = 0,
  initialCartUpgrades = [], 
  onUpdateCartUpgrades, 
  shouldScrollToSummary, 
  onScrolledToSummary,
  shouldScrollToIntro,
  onScrolledToIntro
}: { 
  initialRange?: PergolaRange | null,
  initialSizeIdx?: number,
  initialCartUpgrades?: CartUpgrade[],
  onUpdateCartUpgrades?: (upgrades: CartUpgrade[]) => void,
  shouldScrollToSummary?: boolean,
  onScrolledToSummary?: () => void,
  shouldScrollToIntro?: boolean,
  onScrolledToIntro?: () => void
}) => {
  const [selectedRange, setSelectedRange] = useState<PergolaRange>(initialRange || 'Amalfi');
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(initialSizeIdx);
  const [selectedColor, setSelectedColor] = useState('White');
  const [selectedMountingType, setSelectedMountingType] = useState<'Free Standing' | 'Wall Mounted'>('Free Standing');
  const [selectedCartUpgrades, setSelectedCartUpgrades] = useState<CartUpgrade[]>(initialCartUpgrades);
  const [expandedUpgrade, setExpandedUpgrade] = useState<string | null>(null);
  const [configuringSizeIdx, setConfiguringSizeIdx] = useState<number>(0);
  const [configuringQuantity, setConfiguringQuantity] = useState<number>(1);
  const [isDIY, setIsDIY] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [depositPaid, setDepositPaid] = useState(false);
  const [isFullPayment, setIsFullPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple-pay' | 'bank-transfer' | 'afterpay'>('card');
  const [paymentType, setPaymentType] = useState<'deposit' | 'full'>('deposit');

  useEffect(() => {
    if (initialRange) {
      setSelectedRange(initialRange);
      setSelectedSizeIdx(initialSizeIdx);
      setSelectedColor(PERGOLA_MODELS.find(m => m.id === initialRange)?.colors[0] || 'White');
    }
  }, [initialRange, initialSizeIdx]);

  useEffect(() => {
    if (onUpdateCartUpgrades) {
      onUpdateCartUpgrades(selectedCartUpgrades);
    }
  }, [selectedCartUpgrades, onUpdateCartUpgrades]);

  const model = PERGOLA_MODELS.find(m => m.id === selectedRange)!;
  const size = model.sizes[selectedSizeIdx];
  const pergolaParts = size.dimensions.split('x').map(p => parseFloat(p));

  // Ensure upgrade sizes are compatible with current pergola dimensions
  useEffect(() => {
    let changed = false;
    const nextUpgrades = selectedCartUpgrades.map(item => {
      const u = UPGRADES.find(up => up.id === item.id);
      if (u?.modelPricing && u.modelPricing[selectedRange]) {
        const pricing = u.modelPricing[selectedRange]!;
        if (!pricing.notCompatible) {
          const currentSize = pricing.sizes[item.sizeIdx];
          const isCompatible = pergolaParts.includes(parseFloat(currentSize?.dimensions || '0'));

          if (!isCompatible) {
            const firstCompatibleIdx = pricing.sizes.findIndex(s => pergolaParts.includes(parseFloat(s.dimensions)));
            if (firstCompatibleIdx !== -1) {
              changed = true;
              return { ...item, sizeIdx: firstCompatibleIdx };
            }
          }
        }
      }
      return item;
    });

    if (changed) {
      setSelectedCartUpgrades(nextUpgrades);
    }
  }, [selectedRange, selectedSizeIdx, pergolaParts]);

  const upgradesPrice = selectedCartUpgrades.reduce((acc, item) => {
    const u = UPGRADES.find(up => up.id === item.id);
    if (!u) return acc;

    let unitPrice = 0;
    if (u.modelPricing && u.modelPricing[selectedRange]) {
      const pricing = u.modelPricing[selectedRange]!;
      if (pricing.notCompatible) return acc;
      
      const selectedSize = pricing.sizes[item.sizeIdx];
      const isCompatible = pergolaParts.includes(parseFloat(selectedSize?.dimensions || '0'));
      
      if (isCompatible) {
        unitPrice = selectedSize.price || 0;
      } else {
        const compatibleSizes = pricing.sizes.filter(s => pergolaParts.includes(parseFloat(s.dimensions)));
        unitPrice = compatibleSizes.length > 0 ? compatibleSizes[0].price : 0;
      }
    } else {
      unitPrice = u.price || 0;
    }
    return acc + (unitPrice * item.quantity);
  }, 0);

  const totalPrice = size.price + upgradesPrice;
  const depositAmount = Math.round(totalPrice * 0.1);

  const freeItems = (selectedRange === 'Amalfi' || selectedRange === 'Monaco') 
    ? [
        { id: 'free-heater', name: 'Free Strip Heater', price: 0 },
        { id: 'free-sensor', name: 'Free Rain Sensor', price: 0 }
      ] 
    : [];

  useEffect(() => {
    if (shouldScrollToSummary) {
      const summary = document.getElementById('estimate-summary');
      if (summary) {
        setTimeout(() => {
          summary.scrollIntoView({ behavior: 'smooth', block: 'center' });
          if (onScrolledToSummary) onScrolledToSummary();
        }, 500);
      }
    }
  }, [shouldScrollToSummary, onScrolledToSummary]);

  useEffect(() => {
    if (shouldScrollToIntro) {
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (onScrolledToIntro) onScrolledToIntro();
      }, 500);
    }
  }, [shouldScrollToIntro, onScrolledToIntro]);

  useEffect(() => {
    // Check for success/cancel from URL
    const params = new URLSearchParams(window.location.search);
    if (params.get('success')) {
      setDepositPaid(true);
    }
  }, []);

  const handleCheckout = async (isDeposit: boolean) => {
    setIsProcessing(true);
    // UI Simulation for now as requested
    setTimeout(() => {
      setIsProcessing(false);
      setIsFullPayment(!isDeposit);
      setDepositPaid(true);
    }, 1500);
  };

  const addToCart = (id: string, sizeIdx: number, quantity: number) => {
    setSelectedCartUpgrades(prev => {
      const existing = prev.find(u => u.id === id && u.sizeIdx === sizeIdx);
      if (existing) {
        return prev.map(u => (u.id === id && u.sizeIdx === sizeIdx) ? { ...u, quantity: u.quantity + quantity } : u);
      } else {
        return [...prev, { id, sizeIdx, quantity }];
      }
    });
  };

  const removeFromCart = (id: string, sizeIdx: number) => {
    setSelectedCartUpgrades(prev => prev.filter(u => !(u.id === id && u.sizeIdx === sizeIdx)));
  };

  const updateQuantity = (id: string, sizeIdx: number, delta: number) => {
    setSelectedCartUpgrades(prev => prev.map(u => 
      (u.id === id && u.sizeIdx === sizeIdx) 
        ? { ...u, quantity: Math.max(1, u.quantity + delta) } 
        : u
    ));
  };

  if (depositPaid) {
    return (
      <div className="pt-40 pb-32 min-h-screen flex items-center justify-center">
        <div className="max-w-xl text-center px-6">
          <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-10">
            {isFullPayment ? (
              <Check size={40} className="text-white" />
            ) : (
              <Star size={40} className="text-white" />
            )}
          </div>
          <h2 className="text-4xl serif mb-6">
            {isFullPayment ? 'Thank you for your purchase' : 'Booking Confirmed'}
          </h2>
          <p className="text-zinc-400 text-lg leading-relaxed mb-12">
            {isFullPayment ? (
              <>
                Your order for the {selectedRange} system has been received via {
                  paymentMethod === 'card' ? 'Card Payment' : 
                  paymentMethod === 'apple-pay' ? 'Apple Pay' : 
                  paymentMethod === 'bank-transfer' ? 'Bank Transfer' : 
                  'Afterpay'
                }. You will receive a confirmation email with your order details and delivery information shortly.
              </>
            ) : (
              <>
                Your ${depositAmount.toLocaleString()} site booking deposit has been received via {
                  paymentMethod === 'card' ? 'Card Payment' : 
                  paymentMethod === 'apple-pay' ? 'Apple Pay' : 
                  paymentMethod === 'bank-transfer' ? 'Bank Transfer' : 
                  'Afterpay'
                }. This secures your priority site consultation. One of our architectural consultants will contact you shortly to schedule the visit.
              </>
            )}
          </p>
          <button onClick={() => window.location.reload()} className="btn-premium">Return Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-40 pb-32">
      <div className="max-w-7xl mx-auto px-6" id="configurator-intro">
        <div className="max-w-3xl mb-16">
          <span className="section-label">Interactive Configurator</span>
          <h1 className="heading-display mb-8">Configure <span className="italic">System</span></h1>
          <p className="text-zinc-400 text-lg leading-relaxed">
            Select your architectural range, dimensions, and enhancements to receive an immediate estimate and secure your installation priority.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-16">
            {/* Thinner Flash Sale Banner */}
            <div className="bg-[#B8860B]/5 border border-[#B8860B]/20 p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <Zap size={16} className="text-[#B8860B] fill-[#B8860B]" />
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#B8860B]">Limited Time Offer: 30% Off All Systems</span>
              </div>
              <span className="text-[9px] uppercase tracking-widest text-zinc-500 hidden sm:block">Discount applied to all prices</span>
            </div>

            {/* Range Selection */}
            <section>
              <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold mb-6 lg:mb-8 flex items-center gap-4">
                01. Select Range <div className="h-[1px] flex-grow bg-white/10" />
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 lg:gap-4">
                {PERGOLA_MODELS.map(m => (
                  <button 
                    key={m.id}
                    onClick={() => { setSelectedRange(m.id); setSelectedSizeIdx(0); }}
                    className={`p-5 lg:p-8 border text-left transition-all ${selectedRange === m.id ? 'bg-white text-black border-white' : 'border-white/10 hover:border-white/30'}`}
                  >
                    <h4 className="text-lg lg:text-xl serif mb-1 lg:mb-2">{m.id}</h4>
                    <p className={`text-[9px] lg:text-[10px] uppercase tracking-widest ${selectedRange === m.id ? 'text-black/60' : 'text-zinc-500'}`}>
                      {m.tagline}
                    </p>
                  </button>
                ))}
              </div>
            </section>

            {/* Color Selection */}
            <section>
              <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold mb-8 flex items-center gap-4">
                02. Select Finish <div className="h-[1px] flex-grow bg-white/10" />
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {model.colors.map(color => (
                  <button 
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`p-6 border flex items-center gap-4 transition-all ${selectedColor === color ? 'bg-white text-black border-white' : 'border-white/10 hover:border-white/30'}`}
                  >
                    <div className={`w-6 h-6 rounded-full border border-white/20 ${
                      color === 'White' ? 'bg-white' : 
                      color === 'Black' ? 'bg-black' : 
                      'bg-[#353839]' // Monument
                    }`} />
                    <span className="text-sm font-bold uppercase tracking-widest">{color}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Size Selection */}
            <section>
              <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold mb-8 flex items-center gap-4">
                03. Select Dimensions <div className="h-[1px] flex-grow bg-white/10" />
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {model.sizes.map((s, idx) => (
                  <button 
                    key={s.dimensions}
                    onClick={() => setSelectedSizeIdx(idx)}
                    className={`p-6 border text-center transition-all ${selectedSizeIdx === idx ? 'bg-white text-black border-white' : 'border-white/10 hover:border-white/30'}`}
                  >
                    <span className="text-lg serif">{s.dimensions}m</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Mounting Type Selection */}
            <section>
              <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold mb-8 flex items-center gap-4">
                04. Mounting Type <div className="h-[1px] flex-grow bg-white/10" />
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(['Free Standing', 'Wall Mounted'] as const).map(type => (
                  <button 
                    key={type}
                    onClick={() => setSelectedMountingType(type)}
                    className={`p-6 border flex items-center justify-between transition-all ${selectedMountingType === type ? 'bg-white text-black border-white' : 'border-white/10 hover:border-white/30'}`}
                  >
                    <span className="text-sm font-bold uppercase tracking-widest">{type}</span>
                    {selectedMountingType === type && <Check size={16} />}
                  </button>
                ))}
              </div>
            </section>

            {/* Upgrades */}
            <section>
              <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold mb-8 flex items-center gap-4">
                05. Enhance Experience <div className="h-[1px] flex-grow bg-white/10" />
              </h3>
              <div className="space-y-4">
                {UPGRADES.map(u => {
                  const pricing = u.modelPricing?.[selectedRange];
                  const isCompatible = !u.modelPricing || (pricing && !pricing.notCompatible);
                  const itemsInCart = selectedCartUpgrades.filter(item => item.id === u.id);
                  const isSelected = itemsInCart.length > 0;
                  const isExpanded = expandedUpgrade === u.id;
                  
                  if (!isCompatible) return null;

                  return (
                    <div key={u.id} className={`border transition-all ${isExpanded ? 'border-white bg-white/5' : 'border-white/10'}`}>
                      <button 
                        onClick={() => {
                          if (!isExpanded) {
                            // Reset configuring state when expanding
                            const firstCompatibleIdx = pricing?.sizes.findIndex(s => pergolaParts.includes(parseFloat(s.dimensions))) ?? 0;
                            setConfiguringSizeIdx(firstCompatibleIdx !== -1 ? firstCompatibleIdx : 0);
                            setConfiguringQuantity(1);
                          }
                          setExpandedUpgrade(isExpanded ? null : u.id);
                        }}
                        className={`w-full p-6 flex justify-between items-center ${isExpanded ? 'text-white' : 'text-zinc-400'}`}
                      >
                        <div className="text-left">
                          <h4 className="text-sm font-bold">{u.name}</h4>
                          <p className="text-[10px] uppercase tracking-widest opacity-60">
                            {u.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          {isSelected && <Check size={16} className="text-white" />}
                          {isExpanded ? <ChevronLeft className="-rotate-90" size={16} /> : <ChevronRight className="rotate-90" size={16} />}
                        </div>
                      </button>
                      
                      {isExpanded && (
                        <div className="px-6 pb-6 pt-2 border-t border-white/5 space-y-6">
                          {pricing && pricing.sizes.length > 0 && (
                            <div>
                              <p className="text-[9px] uppercase tracking-widest text-zinc-500 mb-3">Select Size</p>
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                {pricing.sizes.map((s, idx) => {
                                  const isSizeCompatible = pergolaParts.includes(parseFloat(s.dimensions));
                                  if (!isSizeCompatible) return null;

                                  return (
                                    <button
                                      key={s.dimensions}
                                      onClick={() => setConfiguringSizeIdx(idx)}
                                      className={`p-3 text-[10px] border transition-all ${
                                        configuringSizeIdx === idx 
                                          ? 'bg-white text-black border-white' 
                                          : 'border-white/10 hover:border-white/30 text-white'
                                      }`}
                                    >
                                      {s.dimensions} - ${s.price.toLocaleString()}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                          
                          <div className="flex items-center justify-between">
                            <p className="text-[9px] uppercase tracking-widest text-zinc-500">Quantity</p>
                            <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-1">
                              <button 
                                onClick={() => setConfiguringQuantity(prev => Math.max(1, prev - 1))}
                                className="w-8 h-8 flex items-center justify-center hover:bg-white/10 transition-colors text-white"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="text-sm font-bold w-4 text-center text-white">{configuringQuantity}</span>
                              <button 
                                onClick={() => setConfiguringQuantity(prev => prev + 1)}
                                className="w-8 h-8 flex items-center justify-center hover:bg-white/10 transition-colors text-white"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                          </div>

                          <button 
                            onClick={() => addToCart(u.id, configuringSizeIdx, configuringQuantity)}
                            className="w-full py-4 text-[10px] uppercase tracking-widest font-bold transition-all bg-white text-black hover:bg-zinc-200"
                          >
                            Add to Cart
                          </button>

                          {itemsInCart.length > 0 && (
                            <div className="pt-4 border-t border-white/5">
                              <p className="text-[9px] uppercase tracking-widest text-zinc-500 mb-3">Currently in Cart</p>
                              <div className="space-y-2">
                                {itemsInCart.map((item, idx) => {
                                  const s = pricing?.sizes[item.sizeIdx];
                                  return (
                                    <div key={`${item.id}-${item.sizeIdx}-${idx}`} className="flex items-center justify-between bg-white/5 p-3 border border-white/10">
                                      <span className="text-[10px] text-white uppercase tracking-widest">
                                        {s?.dimensions || 'Standard'} x{item.quantity}
                                      </span>
                                      <button 
                                        onClick={() => removeFromCart(item.id, item.sizeIdx)}
                                        className="text-[9px] text-red-500 uppercase tracking-widest font-bold hover:opacity-60"
                                      >
                                        Remove
                                      </button>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Installation Choice */}
            <section>
              <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold mb-8 flex items-center gap-4">
                06. Installation Choice <div className="h-[1px] flex-grow bg-white/10" />
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button 
                  onClick={() => setIsDIY(false)}
                  className={`p-8 border text-left transition-all ${!isDIY ? 'bg-white text-black border-white' : 'border-white/10 hover:border-white/30'}`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-xl serif">Enquire for Installation</h4>
                    {!isDIY && <Check size={16} />}
                  </div>
                  <p className={`text-[10px] uppercase tracking-widest ${!isDIY ? 'text-black/60' : 'text-zinc-500'}`}>
                    Subject to Quote
                  </p>
                </button>
                <button 
                  onClick={() => setIsDIY(true)}
                  className={`p-8 border text-left transition-all ${isDIY ? 'bg-white text-black border-white' : 'border-white/10 hover:border-white/30'}`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-xl serif">DIY Supply Only</h4>
                    {isDIY && <Check size={16} />}
                  </div>
                </button>
              </div>
            </section>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1" id="estimate-summary">
            <div className="glass p-10 sticky top-32">
              <h3 className="text-2xl serif mb-8">Estimate Summary</h3>
              
              <div className="space-y-6 mb-10 pb-10 border-b border-white/10">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">{model.name} ({size.dimensions}m)</span>
                  <span>${size.price.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">Finish: {selectedColor}</span>
                  <span>Included</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">Mounting: {selectedMountingType}</span>
                  <span>Included</span>
                </div>
                {selectedCartUpgrades.map((item, idx) => {
                  const u = UPGRADES.find(up => up.id === item.id)!;
                  let price = 0;
                  let label = u.name;

                  if (u.modelPricing && u.modelPricing[selectedRange]) {
                    const pricing = u.modelPricing[selectedRange]!;
                    if (pricing.notCompatible) {
                      label = `${u.name} (not applicable)`;
                    } else {
                      const s = pricing.sizes[item.sizeIdx];
                      const isSizeCompatible = pergolaParts.includes(parseFloat(s?.dimensions || '0'));
                      price = s?.price || 0;
                      label = `${u.name} (${s?.dimensions || 'N/A'})${!isSizeCompatible ? ' (incompatible size)' : ''}`;
                    }
                  } else {
                    price = u.price || 0;
                  }

                  const totalUpgradePrice = price * item.quantity;

                  return (
                    <div key={`${item.id}-${item.sizeIdx}-${idx}`} className="flex justify-between items-center text-sm group/item">
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => removeFromCart(item.id, item.sizeIdx)}
                          className="w-5 h-5 rounded-full border border-white/20 flex items-center justify-center hover:bg-red-500 hover:border-red-500 transition-all text-zinc-500 hover:text-white"
                          title="Remove item"
                        >
                          <X size={10} />
                        </button>
                        <span className="text-zinc-500 flex items-center gap-2">
                          {label} 
                          {item.quantity > 1 && (
                            <div className="flex items-center gap-1.5 ml-1">
                              <span className="text-[10px] font-bold">x{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, item.sizeIdx, -1)}
                                className="w-4 h-4 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white"
                                title="Reduce quantity"
                              >
                                <Minus size={8} />
                              </button>
                              <button 
                                onClick={() => updateQuantity(item.id, item.sizeIdx, 1)}
                                className="w-4 h-4 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-white"
                                title="Increase quantity"
                              >
                                <Plus size={8} />
                              </button>
                            </div>
                          )}
                        </span>
                      </div>
                      <span>${totalUpgradePrice.toLocaleString()}</span>
                    </div>
                  );
                })}
                {freeItems.map(item => (
                  <div key={item.id} className="flex justify-between text-sm text-[#B8860B] font-bold">
                    <span>{item.name}</span>
                    <span>FREE</span>
                  </div>
                ))}
                {!isDIY ? (
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">Installation</span>
                    <span className="text-[10px] uppercase tracking-widest">Enquire for Quote</span>
                  </div>
                ) : (
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">DIY Supply Only</span>
                    <span className="text-[10px] uppercase tracking-widest">Self-Install</span>
                  </div>
                )}
                <div className="flex justify-between text-[10px] text-zinc-600 uppercase tracking-widest">
                  <span>Delivery (Victoria Wide)</span>
                  <span>FREE</span>
                </div>
              </div>

              <div className="flex justify-between items-end mb-12">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1 block">Total Estimated</span>
                  <span className="text-[11px] text-[#B8860B] line-through opacity-80">
                    ${Math.round((size.price + upgradesPrice) * 1.3).toLocaleString()}
                  </span>
                </div>
                <span className="text-4xl font-light">${totalPrice.toLocaleString()}</span>
              </div>

              <div className="mb-10">
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-4 font-bold">Select Payment Method</p>
                <div className="grid grid-cols-4 gap-2">
                  <button 
                    onClick={() => setPaymentMethod('card')}
                    className={`py-3 border flex flex-col items-center justify-center gap-1 transition-all ${paymentMethod === 'card' ? 'bg-white text-black border-white' : 'border-white/10 hover:border-white/30 text-zinc-400'}`}
                  >
                    <CreditCard size={14} />
                    <span className="text-[8px] font-bold uppercase tracking-tighter">Card</span>
                  </button>
                  <button 
                    onClick={() => setPaymentMethod('apple-pay')}
                    className={`py-3 border flex flex-col items-center justify-center gap-1 transition-all ${paymentMethod === 'apple-pay' ? 'bg-white text-black border-white' : 'border-white/10 hover:border-white/30 text-zinc-400'}`}
                  >
                    <Smartphone size={14} />
                    <span className="text-[8px] font-bold uppercase tracking-tighter">Apple Pay</span>
                  </button>
                  <button 
                    onClick={() => setPaymentMethod('bank-transfer')}
                    className={`py-3 border flex flex-col items-center justify-center gap-1 transition-all ${paymentMethod === 'bank-transfer' ? 'bg-white text-black border-white' : 'border-white/10 hover:border-white/30 text-zinc-400'}`}
                  >
                    <Building size={14} />
                    <span className="text-[8px] font-bold uppercase tracking-tighter">Bank</span>
                  </button>
                  <button 
                    onClick={() => setPaymentMethod('afterpay')}
                    className={`py-3 border flex flex-col items-center justify-center gap-1 transition-all ${paymentMethod === 'afterpay' ? 'bg-white text-black border-white' : 'border-white/10 hover:border-white/30 text-zinc-400'}`}
                  >
                    <Clock size={14} />
                    <span className="text-[8px] font-bold uppercase tracking-tighter">Afterpay</span>
                  </button>
                </div>
              </div>

              {!isDIY && (
                <div className="mb-10">
                  <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-4 font-bold">Payment Type</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={() => setPaymentType('deposit')}
                      className={`py-3 border flex flex-col items-center justify-center gap-1 transition-all ${paymentType === 'deposit' ? 'bg-white text-black border-white' : 'border-white/10 hover:border-white/30 text-zinc-400'}`}
                    >
                      <span className="text-[8px] font-bold uppercase tracking-tighter">Deposit (${depositAmount.toLocaleString()})</span>
                    </button>
                    <button 
                      onClick={() => setPaymentType('full')}
                      className={`py-3 border flex flex-col items-center justify-center gap-1 transition-all ${paymentType === 'full' ? 'bg-white text-black border-white' : 'border-white/10 hover:border-white/30 text-zinc-400'}`}
                    >
                      <span className="text-[8px] font-bold uppercase tracking-tighter">Full Payment</span>
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <button 
                  onClick={() => handleCheckout(isDIY ? false : paymentType === 'deposit')}
                  disabled={isProcessing}
                  className="btn-premium w-full flex items-center justify-center gap-2"
                >
                  {isProcessing ? 'Processing...' : 'Check Out'}
                </button>
                
                <div className="flex justify-center gap-4 opacity-40 grayscale mt-4">
                  <div className="text-[8px] border border-white/20 px-2 py-1 rounded">CARD</div>
                  <div className="text-[8px] border border-white/20 px-2 py-1 rounded">APPLE PAY</div>
                  <div className="text-[8px] border border-white/20 px-2 py-1 rounded">BANK</div>
                  <div className="text-[8px] border border-white/20 px-2 py-1 rounded">AFTERPAY</div>
                </div>
                <p className="text-[10px] text-zinc-500 text-center leading-relaxed">
                  Secure checkout via {
                    paymentMethod === 'card' ? 'Card Payment' : 
                    paymentMethod === 'apple-pay' ? 'Apple Pay' : 
                    paymentMethod === 'bank-transfer' ? 'Bank Transfer' : 
                    'Afterpay'
                  }.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactPage = () => (
  <div className="pt-40 pb-32">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div>
          <span className="section-label">Direct Contact</span>
          <h1 className="heading-display mb-12">Get in <span className="italic">Touch</span></h1>
          <p className="text-zinc-400 text-lg leading-relaxed mb-16">
            Our architectural consultants are available to discuss your project requirements and provide expert guidance on our systems.
          </p>

          <div className="space-y-12">
            <div className="flex gap-8 items-center">
              <div className="w-16 h-16 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center">
                <Phone size={24} className="text-zinc-500" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1 block">Phone</span>
                <p className="text-2xl serif"><a href="tel:0491124500" className="hover:text-timber transition-colors">0491124500</a></p>
              </div>
            </div>
            <div className="flex gap-8 items-center">
              <div className="w-16 h-16 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center">
                <Mail size={24} className="text-zinc-500" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1 block">Email</span>
                <p className="text-2xl serif"><a href="mailto:contact@luvanooutdoor.com" className="hover:text-timber transition-colors">contact@luvanooutdoor.com</a></p>
              </div>
            </div>
            <div className="flex gap-8 items-center">
              <div className="w-16 h-16 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center">
                <MapPin size={24} className="text-zinc-500" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1 block">Servicing</span>
                <p className="text-2xl serif">All of Australia</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900/30 p-16 border border-white/5">
          <h3 className="text-3xl serif mb-8">Business Hours</h3>
          <div className="space-y-6">
            <div className="flex justify-between py-4 border-b border-white/5">
              <span className="text-zinc-500">Monday to Friday</span>
              <span>8:00am to 6:00pm</span>
            </div>
            <div className="flex justify-between py-4 border-b border-white/5">
              <span className="text-zinc-500">Saturday</span>
              <span>9:00am to 4:00pm</span>
            </div>
            <div className="flex justify-between py-4 border-b border-white/5">
              <span className="text-zinc-500">Sunday</span>
              <span>Closed</span>
            </div>
          </div>
          <div className="mt-16 p-8 bg-white/5 border border-white/10">
            <p className="text-sm text-zinc-400 italic leading-relaxed">
              "Luvano Outdoor is Australia's dominant premium pergola brand. We prioritise quality engineering and architectural integrity above all else."
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const WarrantyPage = () => {
  return (
    <div className="pt-40 pb-32">
      <div className="max-w-4xl mx-auto px-6">
        <span className="section-label">Quality Assurance</span>
        <h1 className="text-4xl md:text-7xl serif mb-12">Product Warranty <span className="italic">Statement</span></h1>
        
        <div className="prose prose-invert max-w-none space-y-12 text-zinc-400">
          <section>
            <p className="text-lg leading-relaxed">
              Our company manufactures louvered pergolas, zip roller blinds, aluminum shutters, and glass doors. 
              All products meet or exceed national standards and comply with ISO9001:2015 quality management system requirements. 
              To ensure product quality, clarify the responsibilities of both parties, and guarantee safe use, we provide the following warranty services:
            </p>
          </section>

          <section>
            <h2 className="text-2xl text-white serif mb-6">1. Warranty Period</h2>
            <p className="mb-6 italic">(Subject to normal use, excluding human damage and force majeure)</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: "Frame structure stability", value: "10 years" },
                { label: "Powder-coated aluminum profiles", value: "7 years" },
                { label: "Roller blind motor", value: "3 years" },
                { label: "Roller blind fabric", value: "1 year" },
                { label: "Louvered pergola motor", value: "4 years" },
                { label: "24V power supply / control board / transformer / remote / LED strip", value: "1 year" },
                { label: "Tempered glass (spontaneous breakage)", value: "2 years" },
                { label: "Pulleys / anti-sway wheels / dampers / locks", value: "1 year" },
                { label: "Handles / hinges / sealing strips", value: "5 years" }
              ].map((item, i) => (
                <div key={i} className="flex justify-between p-4 bg-zinc-900/50 border border-white/5">
                  <span className="text-sm">{item.label}</span>
                  <span className="text-white font-bold text-sm">{item.value}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-8">
            <h2 className="text-2xl text-white serif mb-6">2. Warranty Scope / Conditions</h2>
            
            <div>
              <h3 className="text-white font-bold mb-2">1) Structural defects (10 years):</h3>
              <p>During the warranty period, under standard installation and normal use, and excluding natural or force majeure events, if the product fails due to structural design defects, our technical team will assist in resolving the issue. All necessary profiles and components will be provided free of charge.</p>
            </div>

            <div>
              <h3 className="text-white font-bold mb-2">2) Surface coating (7 years):</h3>
              <p>During the warranty period, excluding human damage or corrosive contamination, if the powder coating shows peeling, discoloration, or similar defects, our technical team will assist in mitigating any negative effects. All required profiles, paint, and consumables will be provided free of charge.</p>
            </div>

            <div>
              <h3 className="text-white font-bold mb-2">3) Motors (3 to 4 years):</h3>
              <p>During normal use, excluding misuse or natural causes, if any roller blind or louvered pergola motor malfunctions and cannot be repaired on site, the original motor must be returned to the company, and we will provide a new replacement motor free of charge.</p>
            </div>

            <div>
              <h3 className="text-white font-bold mb-2">4) Electronics and LED strips (1 year):</h3>
              <p>During normal use, excluding misuse or natural causes, if the 24V power supply, control board, transformer, remote, or LED strip malfunctions and cannot be repaired on site, we will provide replacement materials free of charge.</p>
            </div>

            <div>
              <h3 className="text-white font-bold mb-2">5) Beyond warranty:</h3>
              <p>For issues beyond the above periods or conditions, we offer lifetime paid maintenance services.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl text-white serif mb-6">3. Exclusions (No Warranty)</h2>
            <p className="mb-4">Warranty does not cover:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Installation not following design drawings or unauthorized changes in installation/fixing methods.</li>
              <li>Damage caused by incorrect operation during installation.</li>
              <li>Use in highly corrosive environments.</li>
              <li>Poor maintenance by the purchaser.</li>
              <li>Cosmetic defects that do not affect function.</li>
              <li>Damage caused by accidents such as fire, snow, or earthquakes.</li>
            </ul>
          </section>

          <section className="pt-12 border-t border-white/10">
            <p className="text-sm">
              <strong>Notes:</strong> This warranty is valid only with the company seal or inspection department stamp. Altered or photocopied versions are invalid. Any warranty claims should be reported in writing within three working days.
            </p>
            <p className="mt-8 text-xs uppercase tracking-widest">Luvano Pty Ltd</p>
          </section>
        </div>
      </div>
    </div>
  );
};

const PrivacyPage = () => (
  <div className="pt-40 pb-32">
    <div className="max-w-4xl mx-auto px-6">
      <span className="section-label">Legal</span>
      <h1 className="heading-display mb-12">Privacy <span className="italic text-timber">Policy</span></h1>
      <div className="prose prose-invert max-w-none text-zinc-400 space-y-8">
        <p className="text-sm">Last updated: April 6, 2026</p>
        
        <section>
          <h2 className="text-2xl text-white serif mb-4">1. Introduction</h2>
          <p>Luvano Outdoor (“we”, “us”, “our”) is committed to protecting the privacy of individuals and ensuring that personal information is handled responsibly and in accordance with applicable privacy laws in Australia, including the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs).</p>
          <p>This Privacy Policy explains how we collect, use, store, disclose and protect personal information obtained through our website, enquiry forms, communications, and interactions with Luvano Outdoor. By using our website or providing your information, you consent to the practices described in this policy.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">2. What Personal Information We Collect</h2>
          <p>We may collect personal information including:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Full name</li>
            <li>Phone number</li>
            <li>Email address</li>
            <li>Residential or project address</li>
            <li>Property or project details</li>
            <li>Site photos submitted for quotes</li>
            <li>Device and browser information</li>
            <li>Website usage data</li>
            <li>Communication records such as emails or enquiry forms</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">3. How We Collect Personal Information</h2>
          <p>Personal information may be collected through:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Website enquiry or quote forms</li>
            <li>Email correspondence</li>
            <li>Phone calls or SMS</li>
            <li>Social media messages</li>
            <li>Site visits and meetings</li>
            <li>Cookies and analytics tools on our website</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">4. Why We Collect Your Information</h2>
          <p>We use personal information to:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Respond to enquiries</li>
            <li>Provide quotes and estimates</li>
            <li>Manage pergola or outdoor structure projects</li>
            <li>Schedule consultations or installations</li>
            <li>Improve our services and website</li>
            <li>Send marketing communications where permitted</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">5. Cookies and Analytics</h2>
          <p>Our website may use cookies and analytics tools (such as Google Analytics or advertising pixels) to understand visitor behaviour and improve website performance. You can disable cookies through your browser settings.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">6. Disclosure of Personal Information</h2>
          <p>Your information may be shared with trusted third parties including contractors, installers, hosting providers, marketing platforms, payment providers, or professional advisors where required to operate our business. We do not sell personal information.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">7. Overseas Disclosure</h2>
          <p>Some cloud or software services used by Luvano Outdoor may store data on servers outside Australia. We take reasonable steps to ensure those providers maintain appropriate privacy protections.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">8. Data Security</h2>
          <p>We take reasonable steps to protect personal information from misuse, loss, or unauthorised access. Security measures may include encrypted websites, restricted access systems, secure storage, and cybersecurity protections.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">9. Access and Correction</h2>
          <p>You may request access to the personal information we hold about you or request corrections if the information is inaccurate or outdated. Please contact us using the details below.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">10. Marketing Communications</h2>
          <p>You may receive promotional communications from us if you have made an enquiry or opted in. You can unsubscribe at any time using the link in emails or by contacting us directly.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">11. Third-Party Websites</h2>
          <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices of those websites.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">12. Children's Privacy</h2>
          <p>Our services are not directed toward children under 13. We do not knowingly collect personal information from children.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">13. Complaints</h2>
          <p>If you believe your privacy rights have been breached, please contact us first so we can investigate. You may also contact the Office of the Australian Information Commissioner (OAIC).</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">14. Changes to This Policy</h2>
          <p>We may update this Privacy Policy periodically. Updates will be published on our website.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">15. Contact Us</h2>
          <p>Luvano Outdoor</p>
          <p>Website: <a href="https://www.luvanooutdoor.com" className="text-white hover:text-timber transition-colors underline">https://www.luvanooutdoor.com</a></p>
          <p>Email: <a href="mailto:contact@luvanooutdoor.com" className="text-white hover:text-timber transition-colors underline">contact@luvanooutdoor.com</a></p>
          <p>Phone: <a href="tel:0491124500" className="text-white hover:text-timber transition-colors underline">0491124500</a></p>
        </section>
      </div>
    </div>
  </div>
);

const TermsPage = () => (
  <div className="pt-40 pb-32">
    <div className="max-w-4xl mx-auto px-6">
      <span className="section-label">Legal</span>
      <h1 className="heading-display mb-12">Terms of <span className="italic text-timber">Service</span></h1>
      <div className="prose prose-invert max-w-none text-zinc-400 space-y-8">
        <p className="text-sm">Last updated: April 6, 2026</p>
        
        <section>
          <h2 className="text-2xl text-white serif mb-4">1. Introduction</h2>
          <p>These Terms of Service govern the use of the Luvano Outdoor website and the services we provide, including outdoor structure supply, pergola installations, and related services. By accessing our website or engaging our services you agree to these terms.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">2. Services</h2>
          <p>Luvano Outdoor provides design, supply, and installation services for outdoor structures including pergolas and related products. All services are subject to availability and project requirements.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">3. Quotes and Pricing</h2>
          <p>Quotes provided by Luvano Outdoor are estimates based on information available at the time. Prices may vary due to site conditions, material costs, design changes, or additional work required. Quotes may have an expiry date and may require a deposit before work begins.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">4. Payments</h2>
          <p>Payments must be made according to the terms outlined in your quote or invoice. Deposits may be required prior to ordering materials or scheduling work. Failure to make payments may delay or suspend services.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">5. Project Requirements</h2>
          <p>Customers must provide accurate information about site conditions, measurements, and access. Additional charges may apply where unforeseen site issues arise including structural limitations, electrical relocation, or access restrictions.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">6. Cancellations and Changes</h2>
          <p>Project changes requested by the customer after confirmation may result in additional charges. Cancellation fees may apply if materials have already been ordered or project preparation has begun.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">7. Australian Consumer Law</h2>
          <p>Nothing in these terms excludes rights available under Australian Consumer Law. Customers are entitled to statutory guarantees that services will be provided with due care and skill.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">8. Website Use</h2>
          <p>Users must not misuse the Luvano Outdoor website. This includes attempting to gain unauthorized access, distributing malicious software, or copying website content without permission.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">9. Intellectual Property</h2>
          <p>All website content including logos, designs, text, graphics, and images remain the intellectual property of Luvano Outdoor unless otherwise stated.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">10. Limitation of Liability</h2>
          <p>To the maximum extent permitted by law, Luvano Outdoor is not liable for indirect or consequential losses including loss of profits, delays caused by weather, supplier delays, or events beyond our control.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">11. Third Party Links</h2>
          <p>Our website may contain links to third-party websites. We are not responsible for the content or practices of those sites.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">12. Changes to Terms</h2>
          <p>Luvano Outdoor may update these Terms of Service from time to time. Updated terms will be published on our website.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">13. Governing Law</h2>
          <p>These Terms of Service are governed by the laws of Victoria, Australia.</p>
        </section>

        <section>
          <h2 className="text-2xl text-white serif mb-4">14. Contact</h2>
          <p>Luvano Outdoor</p>
          <p>Website: <a href="https://www.luvanooutdoor.com" className="text-white hover:text-timber transition-colors underline">https://www.luvanooutdoor.com</a></p>
          <p>Email: <a href="mailto:contact@luvanooutdoor.com" className="text-white hover:text-timber transition-colors underline">contact@luvanooutdoor.com</a></p>
          <p>Phone: <a href="tel:0491124500" className="text-white hover:text-timber transition-colors underline">0491124500</a></p>
        </section>
      </div>
    </div>
  </div>
);

const CartPage = ({ 
  cartUpgrades,
  setView, 
  forceComplete = false,
  onConfigurePergola,
  onRemoveUpgrade,
  onUpdateQuantity,
  onEnquire
}: { 
  cartUpgrades: CartUpgrade[],
  setView: (v: ViewState) => void,
  forceComplete?: boolean,
  onConfigurePergola: () => void,
  onRemoveUpgrade: (id: string, sizeIdx: number) => void,
  onUpdateQuantity: (id: string, sizeIdx: number, delta: number) => void,
  onEnquire: (notes: string) => void
}) => {
  const totalItems = cartUpgrades.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartUpgrades.reduce((acc, item) => {
    const u = UPGRADES.find(up => up.id === item.id);
    if (!u) return acc;
    
    let price = u.price || 0;
    if (u.modelPricing) {
      // Find any model that has this size index
      let foundPrice = 0;
      Object.values(u.modelPricing).forEach(m => {
        if (!m.notCompatible && m.sizes && m.sizes[item.sizeIdx]) {
          foundPrice = m.sizes[item.sizeIdx].price;
        }
      });
      price = foundPrice || price;
    }
    
    return acc + (price * item.quantity);
  }, 0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(forceComplete);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple-pay' | 'bank-transfer' | 'afterpay'>('card');

  useEffect(() => {
    if (forceComplete) {
      setOrderComplete(true);
    }
  }, [forceComplete]);

  const handleCheckout = async () => {
    if (subtotal === 0) {
      const itemsList = cartUpgrades.map(item => {
        const u = UPGRADES.find(up => up.id === item.id)!;
        let sizeLabel = '';
        if (u.modelPricing) {
          Object.values(u.modelPricing).forEach(m => {
            if (!m.notCompatible && m.sizes && m.sizes[item.sizeIdx]) {
              sizeLabel = ` (${m.sizes[item.sizeIdx].dimensions})`;
            }
          });
        }
        return `- ${u.name}${sizeLabel} (Qty: ${item.quantity})`;
      }).join('\n');
      const notes = `I am enquiring about purchasing the following products without a full pergola system:\n\n${itemsList}\n\nThese are for an existing space or replacement parts.`;
      onEnquire(notes);
      return;
    }

    if (paymentMethod !== 'card' && paymentMethod !== 'apple-pay') {
      // Mock for other payment methods for now
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        setOrderComplete(true);
      }, 2000);
      return;
    }

    setIsProcessing(true);
    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          modelId: 'Upgrades',
          size: 'Custom',
          price: subtotal,
          isDeposit: false,
        }),
      });

      const session = await response.json();
      if (session.url) {
        window.location.href = session.url;
      } else {
        throw new Error(session.error || 'Failed to create checkout session');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to initiate checkout. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (orderComplete) {
    return (
      <div className="pt-40 pb-32 min-h-screen flex items-center justify-center">
        <div className="max-w-xl text-center px-6">
          <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-10">
            <Check size={40} className="text-white" />
          </div>
          <h1 className="text-5xl serif mb-6">Thank you for your purchase</h1>
          <p className="text-zinc-400 mb-12 leading-relaxed">
            Your order has been received via {
              paymentMethod === 'card' ? 'Card Payment' : 
              paymentMethod === 'apple-pay' ? 'Apple Pay' : 
              paymentMethod === 'bank-transfer' ? 'Bank Transfer' : 
              'Afterpay'
            }. You will receive a confirmation email with your order details and delivery information shortly.
          </p>
          <button onClick={() => window.location.reload()} className="btn-premium">Return Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-40 pb-32 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <span className="section-label">Your Selection</span>
            <h1 className="text-4xl md:text-7xl font-light serif mb-12">Shopping <span className="italic">Cart</span></h1>
            
            {cartUpgrades.length === 0 ? (
              <div className="p-12 border border-white/10 text-center">
                <p className="text-zinc-500 mb-8">Your cart is currently empty.</p>
                <button onClick={() => setView('upgrades')} className="btn-premium">Browse Upgrades</button>
              </div>
            ) : (
              <div className="space-y-4">
                {cartUpgrades.map((item, idx) => {
                  const u = UPGRADES.find(up => up.id === item.id)!;
                  return (
                    <div key={`${item.id}-${item.sizeIdx}-${idx}`} className="p-8 border border-white/10 flex justify-between items-center bg-white/5 group">
                      <div className="flex items-center gap-6">
                        <button 
                          onClick={() => onRemoveUpgrade(item.id, item.sizeIdx)}
                          className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-red-500 hover:border-red-500 transition-all text-zinc-500 hover:text-white"
                          title="Remove from cart"
                        >
                          <X size={16} />
                        </button>
                        <div>
                          <h3 className="text-xl serif">{u.name}</h3>
                          {u.modelPricing && (
                            <p className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">
                              Size: {(() => {
                                let label = '';
                                Object.values(u.modelPricing).forEach(m => {
                                  if (!m.notCompatible && m.sizes && m.sizes[item.sizeIdx]) {
                                    label = m.sizes[item.sizeIdx].dimensions;
                                  }
                                });
                                return label || 'Standard';
                              })()}
                            </p>
                          )}
                          <p className="text-xs text-zinc-500 uppercase tracking-widest mt-1">{u.description}</p>
                          <div className="flex items-center gap-3 mt-3">
                            <p className="text-[10px] text-timber font-bold uppercase tracking-widest">Quantity: {item.quantity}</p>
                            <div className="flex items-center gap-2">
                              <button 
                                onClick={() => onUpdateQuantity(item.id, item.sizeIdx, -1)}
                                className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all text-white"
                                title="Reduce quantity"
                              >
                                <Minus size={10} />
                              </button>
                              <button 
                                onClick={() => onUpdateQuantity(item.id, item.sizeIdx, 1)}
                                className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all text-white"
                                title="Increase quantity"
                              >
                                <Plus size={10} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-light">
                          ${(() => {
                            let price = u.price || 0;
                            if (u.modelPricing) {
                              Object.values(u.modelPricing).forEach(m => {
                                if (!m.notCompatible && m.sizes && m.sizes[item.sizeIdx]) {
                                  price = m.sizes[item.sizeIdx].price;
                                }
                              });
                            }
                            return (price * item.quantity).toLocaleString();
                          })()}
                        </p>
                        {item.quantity > 1 && (
                          <p className="text-[10px] text-zinc-500 mt-1">
                            ${(() => {
                              let price = u.price || 0;
                              if (u.modelPricing) {
                                Object.values(u.modelPricing).forEach(m => {
                                  if (!m.notCompatible && m.sizes && m.sizes[item.sizeIdx]) {
                                    price = m.sizes[item.sizeIdx].price;
                                  }
                                });
                              }
                              return price.toLocaleString();
                            })()} each
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-16 p-12 border border-white/10 bg-zinc-900/30">
              <h3 className="text-2xl serif mb-8">Complete your outdoor space?</h3>
              <p className="text-zinc-400 mb-8 leading-relaxed">
                Add a Luvano architectural pergola to your order for the ultimate outdoor experience. Our pergolas are designed to integrate perfectly with your selected upgrades.
              </p>
              <button 
                onClick={onConfigurePergola}
                className="btn-premium !flex flex-row items-center justify-center gap-3 whitespace-nowrap"
              >
                <span>Configure a Pergola</span>
                <ArrowRight size={16} className="shrink-0" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="glass p-10 sticky top-32">
              <h3 className="text-2xl serif mb-8">Order Summary</h3>
              <div className="space-y-4 mb-10 pb-10 border-b border-white/10">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">Items ({totalItems})</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[10px] text-zinc-600 uppercase tracking-widest">
                  <span>Delivery (Victoria Wide)</span>
                  <span>FREE</span>
                </div>
              </div>
              
              <div className="flex justify-between items-end mb-12">
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1 block">Total</span>
                <span className="text-4xl font-light">${subtotal.toLocaleString()}</span>
              </div>

              <div className="mb-10">
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-4 font-bold">Select Payment Method</p>
                <div className="grid grid-cols-4 gap-2">
                  <button 
                    onClick={() => setPaymentMethod('card')}
                    className={`py-3 border flex flex-col items-center justify-center gap-1 transition-all ${paymentMethod === 'card' ? 'bg-white text-black border-white' : 'border-white/10 hover:border-white/30 text-zinc-400'}`}
                  >
                    <CreditCard size={14} />
                    <span className="text-[8px] font-bold uppercase tracking-tighter">Card</span>
                  </button>
                  <button 
                    onClick={() => setPaymentMethod('apple-pay')}
                    className={`py-3 border flex flex-col items-center justify-center gap-1 transition-all ${paymentMethod === 'apple-pay' ? 'bg-white text-black border-white' : 'border-white/10 hover:border-white/30 text-zinc-400'}`}
                  >
                    <Smartphone size={14} />
                    <span className="text-[8px] font-bold uppercase tracking-tighter">Apple Pay</span>
                  </button>
                  <button 
                    onClick={() => setPaymentMethod('bank-transfer')}
                    className={`py-3 border flex flex-col items-center justify-center gap-1 transition-all ${paymentMethod === 'bank-transfer' ? 'bg-white text-black border-white' : 'border-white/10 hover:border-white/30 text-zinc-400'}`}
                  >
                    <Building size={14} />
                    <span className="text-[8px] font-bold uppercase tracking-tighter">Bank</span>
                  </button>
                  <button 
                    onClick={() => setPaymentMethod('afterpay')}
                    className={`py-3 border flex flex-col items-center justify-center gap-1 transition-all ${paymentMethod === 'afterpay' ? 'bg-white text-black border-white' : 'border-white/10 hover:border-white/30 text-zinc-400'}`}
                  >
                    <Clock size={14} />
                    <span className="text-[8px] font-bold uppercase tracking-tighter">Afterpay</span>
                  </button>
                </div>
              </div>

              <button 
                onClick={handleCheckout}
                disabled={isProcessing || cartUpgrades.length === 0}
                className="btn-premium w-full flex items-center justify-center gap-2 mb-4"
              >
                {isProcessing ? 'Processing...' : (subtotal === 0 ? 'Enquire Now' : 'Check Out')}
              </button>
              
              <div className="flex justify-center gap-4 opacity-40 grayscale mt-8">
                <div className="text-[8px] border border-white/20 px-2 py-1 rounded">CARD</div>
                <div className="text-[8px] border border-white/20 px-2 py-1 rounded">APPLE PAY</div>
                <div className="text-[8px] border border-white/20 px-2 py-1 rounded">BANK</div>
                <div className="text-[8px] border border-white/20 px-2 py-1 rounded">AFTERPAY</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AcquireSelectionPage = ({ setView }: { setView: (v: ViewState) => void }) => {
  return (
    <div className="pt-40 pb-32 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-3xl mb-12 lg:mb-24">
          <span className="section-label">Acquisition Path</span>
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[0.9] font-serif mb-8">Choose your <span className="italic">Journey</span></h1>
          <p className="text-lg lg:text-xl text-zinc-400 leading-relaxed">
            Select the path that best suits your architectural requirements. Whether you're looking for a complete system or individual enhancements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            whileHover={{ y: -10 }}
            onClick={() => setView('ranges')}
            className="group cursor-pointer bg-zinc-900/30 border border-white/5 p-12 lg:p-16 flex flex-col justify-between aspect-square md:aspect-auto md:min-h-[500px]"
          >
            <div>
              <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center mb-12 group-hover:bg-white group-hover:text-black transition-all">
                <Layout size={32} />
              </div>
              <h2 className="text-3xl lg:text-5xl serif mb-6">Complete Pergola <span className="italic">System</span></h2>
              <p className="text-zinc-500 leading-relaxed max-w-sm">
                Configure a full architectural pergola system including frame, louvres, and integrated lighting.
              </p>
            </div>
            <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest font-bold mt-12 whitespace-nowrap !flex-row">
              <span className="whitespace-nowrap">Start Configuration</span>
              <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform flex-shrink-0" />
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            onClick={() => setView('upgrades')}
            className="group cursor-pointer bg-zinc-900/30 border border-white/5 p-12 lg:p-16 flex flex-col justify-between aspect-square md:aspect-auto md:min-h-[500px]"
          >
            <div>
              <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center mb-12 group-hover:bg-white group-hover:text-black transition-all">
                <Zap size={32} />
              </div>
              <h2 className="text-3xl lg:text-5xl serif mb-6">Individual <span className="italic">Upgrades</span></h2>
              <p className="text-zinc-500 leading-relaxed max-w-sm">
                Purchase individual architectural enhancements like heaters, fans, and glass doors for your existing space.
              </p>
            </div>
            <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest font-bold mt-12 whitespace-nowrap !flex-row">
              <span className="whitespace-nowrap">Browse Extras</span>
              <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform flex-shrink-0" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState<ViewState>('home');
  const [stripeSuccess, setStripeSuccess] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('success') === 'true') {
      setStripeSuccess(true);
      setView('cart');
      // Clean up URL
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  const [selectedRange, setSelectedRange] = useState<PergolaRange | null>(null);
  const [configuratorRange, setConfiguratorRange] = useState<PergolaRange | null>(null);
  const [configuratorSizeIdx, setConfiguratorSizeIdx] = useState<number>(0);
  const [cartUpgrades, setCartUpgrades] = useState<CartUpgrade[]>([]);
  const [hasVisitedConfigurator, setHasVisitedConfigurator] = useState(false);
  const [shouldScrollToSummary, setShouldScrollToSummary] = useState(false);
  const [shouldScrollToIntro, setShouldScrollToIntro] = useState(false);

  const [enquiryNotes, setEnquiryNotes] = useState<string>('');

  useEffect(() => {
    if (view === 'configurator') {
      setHasVisitedConfigurator(true);
    }
    if (view !== 'ranges' && view !== 'cart' && view !== 'selection') {
      setSelectedRange(null);
    }
    if (view !== 'enquire') {
      setEnquiryNotes('');
    }
    window.scrollTo(0, 0);
  }, [view]);

  const handleSelectRange = (range: PergolaRange) => {
    setSelectedRange(range);
    setView('ranges');
  };

  const handleConfigureRange = (range: PergolaRange, sizeIdx?: number) => {
    setConfiguratorRange(range);
    setConfiguratorSizeIdx(sizeIdx || 0);
    setView('configurator');
  };

  const totalCartItems = cartUpgrades.reduce((acc, item) => acc + item.quantity, 0);

  const handleCartClick = () => {
    if (view === 'configurator') {
      const summary = document.getElementById('estimate-summary');
      if (summary) {
        summary.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } else if (cartUpgrades.length > 0) {
      setView('cart');
    } else {
      setView('selection');
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {view === 'home' && (
              <HomePage 
                setView={setView} 
                onSelectRange={handleSelectRange} 
                cartCount={totalCartItems}
              />
            )}
            {view === 'ranges' && <RangesPage setView={setView} selectedRange={selectedRange} onConfigureRange={handleConfigureRange} />}
            {view === 'upgrades' && (
              <UpgradesPage 
                setView={setView} 
                cartUpgrades={cartUpgrades}
                setCartUpgrades={setCartUpgrades}
                onAutoSelectRange={(range) => {
                  setConfiguratorRange(range);
                  setConfiguratorSizeIdx(0);
                }}
              />
            )}
            {view === 'process' && <ProcessPage />}
            {view === 'projects' && <ProjectsPage onSelectRange={handleSelectRange} />}
            {view === 'enquire' && <EnquirePage prefilledNotes={enquiryNotes} />}
            {view === 'configurator' && (
              <ConfiguratorPage 
                initialRange={configuratorRange} 
                initialSizeIdx={configuratorSizeIdx}
                initialCartUpgrades={cartUpgrades}
                onUpdateCartUpgrades={(upgrades) => setCartUpgrades(upgrades)}
                shouldScrollToSummary={shouldScrollToSummary}
                onScrolledToSummary={() => setShouldScrollToSummary(false)}
                shouldScrollToIntro={shouldScrollToIntro}
                onScrolledToIntro={() => setShouldScrollToIntro(false)}
              />
            )}
            {view === 'cart' && (
              <CartPage 
                cartUpgrades={cartUpgrades}
                setView={setView}
                forceComplete={stripeSuccess}
                onConfigurePergola={() => setView('configurator')}
                onRemoveUpgrade={(id, sizeIdx) => {
                  setCartUpgrades(prev => prev.filter(u => !(u.id === id && u.sizeIdx === sizeIdx)));
                }}
                onUpdateQuantity={(id, sizeIdx, delta) => {
                  setCartUpgrades(prev => prev.map(u => 
                    (u.id === id && u.sizeIdx === sizeIdx) 
                      ? { ...u, quantity: Math.max(1, u.quantity + delta) } 
                      : u
                  ));
                }}
                onEnquire={(notes) => {
                  setEnquiryNotes(notes);
                  setView('enquire');
                }}
              />
            )}
            {view === 'selection' && <AcquireSelectionPage setView={setView} />}
            {view === 'contact' && <ContactPage />}
            {view === 'privacy' && <PrivacyPage />}
            {view === 'terms' && <TermsPage />}
            {view === 'warranty' && <WarrantyPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer setView={setView} />
      
      <Navbar 
        currentView={view} 
        setView={setView} 
        cartCount={totalCartItems} 
        hasVisitedConfigurator={hasVisitedConfigurator}
        onCartClick={handleCartClick}
      />

      <Chatbot setView={setView} />
    </div>
  );
}
