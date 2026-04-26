import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, ArrowRight, Star, Facebook, Instagram, Youtube } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Products', path: '/products' },
  // { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <div className="fixed top-0 left-0 w-full z-[60]">
      <div className="bg-yellow-400 py-2 text-center shadow-md">
        <p className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-brand-950 flex items-center justify-center gap-2 sm:gap-4 px-4 overflow-hidden whitespace-nowrap">
          <Star size={12} className="fill-brand-950 shrink-0 animate-pulse" />
          <span>India's No. 1 Quality Best In India</span>
          <span className="hidden sm:inline opacity-30">|</span>
          <span className="hidden sm:inline">Certified Premium Exports</span>
          <Star size={12} className="fill-brand-950 shrink-0 animate-pulse" />
        </p>
      </div>
      <nav className={`w-full transition-all duration-300 ${scrolled ? 'glass py-2' : 'bg-white py-3 border-b border-earth-100'}`}>
        <div className="container-custom flex items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white text-lg">
              🌱
            </div>
            <span className="text-xl font-bold text-brand-600 tracking-wider uppercase">
              GLENCOE EXIM
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-semibold transition-colors hover:text-brand-600 ${location.pathname === link.path ? 'text-brand-600' : 'text-earth-500'}`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" className="btn btn-primary py-2.5 px-6">
              Request Quote
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-earth-900"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full glass md:hidden border-t border-earth-100"
            >
              <div className="flex flex-col p-6 gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`text-lg font-medium p-2 rounded-lg transition-colors ${location.pathname === link.path ? 'bg-brand-50 text-brand-600' : 'text-earth-600'}`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link to="/contact" className="btn btn-primary mt-2">
                  Inquire Now
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  );
}

export function FixedQualitySeal() {
  return (
    <div className="fixed top-32 right-8 z-[45] hidden xl:block pointer-events-none">
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        className="relative group"
      >
        <div className="absolute inset-0 bg-yellow-400 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity animate-pulse"></div>
        <div className="relative bg-white border-4 border-yellow-400 p-4 rounded-full shadow-2xl flex flex-col items-center justify-center w-32 h-32 text-center transform hover:scale-110 transition-transform duration-500">
          <Star size={24} className="fill-yellow-400 text-yellow-400 mb-1" />
          <span className="text-[10px] font-black uppercase text-brand-950 leading-tight tracking-tighter">
            VOTED #1<br/>QUALITY<br/>INDIA
          </span>
          <div className="absolute -top-2 -right-2 bg-brand-600 text-white text-[8px] font-bold px-2 py-0.5 rounded-full">
            OFFICIAL
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-earth-900 text-earth-300 py-20 px-6 sm:px-12 lg:px-24">
      <div className="container-custom grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">G</span>
            </div>
            <span className="text-2xl font-display font-bold text-white">GLENCOE EXIM</span>
          </Link>
          <p className="text-earth-400 leading-relaxed">
            Leading exporters of premium organic fertilizers and bovine derivatives. Committed to sustainable agriculture and quality exports worldwide.
          </p>
          <div className="bg-yellow-400/10 border border-yellow-400/20 p-4 rounded-xl">
             <div className="flex items-center gap-2 text-yellow-500 mb-1">
                <Star size={14} className="fill-yellow-500" />
                <span className="text-[10px] font-bold uppercase tracking-widest">No. 1 Quality</span>
             </div>
             <p className="text-xs text-earth-300 font-medium">Ranked Best Quality India Export Partner 2026</p>
          </div>
          <div className="flex gap-4">
            <a href="https://www.facebook.com/share/1LV68hgcNo/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-earth-700 flex items-center justify-center hover:bg-brand-600 hover:border-brand-600 transition-all" title="Facebook">
              <Facebook size={18} />
            </a>
            <a href="https://www.instagram.com/glencoeeximpvt.ltd?utm_source=qr" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-earth-700 flex items-center justify-center hover:bg-brand-600 hover:border-brand-600 transition-all" title="Instagram">
              <Instagram size={18} />
            </a>
            <a href="https://youtube.com/@glencoeexim?si=ji72-55R4DvNFjDO" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-earth-700 flex items-center justify-center hover:bg-brand-600 hover:border-brand-600 transition-all" title="YouTube">
              <Youtube size={18} />
            </a>
            <a href="tel:+916309171771" className="w-10 h-10 rounded-full border border-earth-700 flex items-center justify-center hover:bg-brand-600 hover:border-brand-600 transition-all" title="Call Us">
              <Phone size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-display font-bold text-lg mb-6">Quick Links</h4>
          <ul className="space-y-4">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="hover:text-brand-400 transition-colors flex items-center gap-2 group">
                  <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-display font-bold text-lg mb-6">Products</h4>
          <ul className="space-y-4">
            <li><Link to="/products" className="hover:text-brand-400 transition-colors">Fruits</Link></li>
            <li><Link to="/products" className="hover:text-brand-400 transition-colors">Vegetables</Link></li>
            <li><Link to="/products" className="hover:text-brand-400 transition-colors">Spices</Link></li>
            <li><Link to="/products" className="hover:text-brand-400 transition-colors">Coffee and tea</Link></li>
            <li><Link to="/products" className="hover:text-brand-400 transition-colors">Marine</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-display font-bold text-lg mb-6">Contact Us</h4>
          <ul className="space-y-4 text-earth-400">
            <li className="flex items-start gap-3">
              <Phone size={18} className="mt-1 text-brand-500 shrink-0" />
              <div className="flex flex-col">
                <span>+91 63091 71771</span>
                <span>+91 93473 66860</span>
                <span>+91 99660 00069</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle size={18} className="mt-1 text-brand-500 shrink-0" />
              <span>info@glencoeexim.com</span>
            </li>
            <li className="flex items-start gap-3 text-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-2 shrink-0"></span>
              <span>MHR House, S.R Nagar, Hyderabad - 500038</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="container-custom mt-20 pt-8 border-t border-earth-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-earth-500">
        <p>© 2026 GLENCOE EXIM. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}

export function StickyContactBar() {
  return (
    <div className="fixed bottom-0 left-0 w-full h-10 bg-brand-600 text-white flex items-center justify-center text-[10px] sm:text-[11px] font-bold tracking-wider z-[100] gap-3 sm:gap-4 md:gap-8 px-4 overflow-hidden whitespace-nowrap">
      <div className="hidden lg:flex items-center gap-1.5 shrink-0">
        <span>📍 Hyderabad, Telangana - 500038</span>
      </div>
      <span className="hidden lg:block opacity-30">|</span>
      <div className="flex items-center gap-2 shrink-0 bg-yellow-400 text-brand-950 px-3 py-1 rounded-full shadow-lg">
        <Star size={12} className="fill-brand-950" />
        <span className="scale-90 sm:scale-100">NO 1 QUALITY IN INDIA</span>
      </div>
      <span className="opacity-30">|</span>
      <div className="flex items-center gap-1.5 shrink-0">
        <span>✉️ info@glencoeexim.com</span>
      </div>
      <span className="hidden md:inline-block tag-organic bg-[#A7C957] text-[#1B2A1D] px-2 py-0.5 rounded ml-2 scale-90">OPEN FOR EXPORT</span>
    </div>
  );
}

export function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="fixed bottom-14 right-8 z-[90] flex flex-col gap-3">
        <AnimatePresence>
          {isVisible && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              onClick={scrollToTop}
              className="w-12 h-12 bg-white text-earth-900 rounded-full flex items-center justify-center shadow-lg border border-earth-100"
              title="Back to Top"
            >
              <ArrowRight size={20} className="-rotate-90" />
            </motion.button>
          )}
        </AnimatePresence>
        <a
          href="tel:+916309171771"
          className="w-12 h-12 bg-brand-600 text-white rounded-full flex items-center justify-center shadow-lg"
          title="Call Us"
        >
          <Phone size={20} />
        </a>
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg"
          title="WhatsApp Us"
        >
          <MessageCircle size={24} />
        </a>
      </div>
    </>
  );
}
