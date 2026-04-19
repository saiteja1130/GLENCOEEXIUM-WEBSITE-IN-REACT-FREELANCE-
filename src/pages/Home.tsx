import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Leaf, ShieldCheck, Globe, Truck, ChevronLeft, ChevronRight } from 'lucide-react';
import { products, testimonials } from '../data';

const slides = [
  {
    tag: "Organic Solutions",
    title: "Pure Organic Farming Solutions",
    description: "Nourishing the earth with 100% natural and sustainable farming methods for a greener future.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1600",
  },
  {
    tag: "Natural Fertilizers",
    title: "Premium Natural Cow Dung Products",
    description: "High-grade organic fertilizers sourced from heritage Indian cattle to revitalize your soil.",
    image: "https://images.unsplash.com/photo-1592919016327-51968d9d5ca4?auto=format&fit=crop&q=80&w=1600",
  },
  {
    tag: "Premium Produce",
    title: "Fresh Quality Fruits And Vegetables",
    description: "Farm-fresh, nutrient-rich produce handpicked and sorted for the finest global kitchens.",
    image: "https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&q=80&w=1600",
  },
  {
    tag: "Global Logistics",
    title: "Trusted Agricultural Export Partner",
    description: "Seamless international supply chain delivering excellence from Indian farms to the world.",
    image: "https://images.unsplash.com/photo-1586528116311-ad86162106ff?auto=format&fit=crop&q=80&w=1600",
  }
];

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
  >
    {children}
  </motion.div>
);

export function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="overflow-hidden bg-earth-50">
      {/* Hero Section Carousel */}
      <section className="relative h-[85vh] min-h-[650px] overflow-hidden bg-brand-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0"
          >
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
              <img
                src={slides[currentSlide].image}
                alt={slides[currentSlide].title}
                className="w-full h-full object-cover scale-110 motion-safe:animate-[zoom_30s_infinite_alternate]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-earth-900/90 via-earth-900/40 to-transparent"></div>
              <div className="absolute inset-0 bg-earth-900/20 shadow-[inset_0_0_200px_rgba(0,0,0,0.5)]"></div>
            </div>

            {/* Content Container */}
            <div className="container-custom h-full flex items-center relative z-10 px-6">
              <div className="max-w-4xl space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="inline-block"
                >
                  <span className="bg-brand-500/90 text-white px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] shadow-lg backdrop-blur-sm">
                    {slides[currentSlide].tag}
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight drop-shadow-2xl"
                >
                  {slides[currentSlide].title.split(' ').map((word, i) => (
                    <span key={i} className={i % 2 !== 0 ? 'text-brand-300' : ''}>
                      {word}{' '}
                    </span>
                  ))}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                  className="text-lg md:text-xl text-brand-50/80 leading-relaxed max-w-xl font-medium"
                >
                  {slides[currentSlide].description}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.8 }}
                  className="flex flex-wrap gap-5 pt-6"
                >
                  <Link 
                    to="/products" 
                    className="group bg-brand-500 hover:bg-brand-400 text-white px-10 py-4 rounded-full text-sm font-bold shadow-xl shadow-brand-900/20 transition-all active:scale-95 flex items-center gap-2"
                  >
                    View Our Products
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link 
                    to="/contact" 
                    className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-full text-sm font-bold transition-all active:scale-95 shadow-xl shadow-black/10"
                  >
                    Get a Quote
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Navigation Shell */}
        <div className="absolute bottom-12 right-6 md:right-12 z-20 flex items-center gap-4">
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-1 transition-all duration-500 rounded-full ${i === currentSlide ? 'w-12 bg-brand-400' : 'w-4 bg-white/30 hover:bg-white/50'}`}
              />
            ))}
          </div>
          <div className="flex gap-2 ml-4">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-brand-500 hover:border-brand-500 transition-all active:scale-90"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-brand-500 hover:border-brand-500 transition-all active:scale-90"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 hidden md:block">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
          >
            <div className="w-1 h-2 bg-brand-400 rounded-full"></div>
          </motion.div>
        </div>
      </section>

      {/* Product Preview Section */}
      <section className="section-padding bg-white">
        <div className="container-custom space-y-10">
          <div className="flex flex-col md:items-end justify-between gap-4 border-b border-earth-100 pb-8">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-brand-600">Featured Products</h2>
              <p className="text-sm text-earth-500 font-medium">Pure, processed, and quality-tested for international standards.</p>
            </div>
            <Link to="/products" className="text-brand-600 font-bold text-sm hover:underline">
              View All 20 Products
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 3).map((product, i) => (
              <div key={product.id}>
                <FadeIn delay={i * 0.1}>
                  <Link to={`/products/${product.id}`} className="group block border border-earth-100/60 p-5 rounded-[16px] hover:shadow-sleek transition-all duration-300 bg-white">
                    <div className="aspect-[16/9] bg-earth-100/50 rounded-xl overflow-hidden mb-5">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="space-y-3">
                      <h4 className="text-lg font-bold text-earth-900 group-hover:text-brand-600 transition-colors uppercase tracking-tight">{product.name}</h4>
                      <p className="text-xs text-earth-500 line-clamp-2 leading-relaxed font-medium">{product.shortDescription}</p>
                      <span className="tag-organic scale-90 -ml-1">BEST SELLER</span>
                    </div>
                  </Link>
                </FadeIn>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="section-padding bg-[#f9faf8]">
        <div className="container-custom grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div className="relative">
              <div className="w-full h-[400px] bg-brand-400 rounded-[24px] overflow-hidden shadow-[20px_20px_0_theme(colors.brand.100)]">
                <img 
                  src="https://images.unsplash.com/photo-1523348830708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800" 
                  alt="Farmer" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="space-y-6">
              <span className="tag-organic">Our Legacy</span>
              <h3 className="text-4xl font-bold text-brand-600 leading-tight">Decades of Excellence in Organic Fertilization.</h3>
              <p className="text-lg text-earth-500 leading-relaxed">
                Glencoeexium represents the finest quality cow dung products from India. We combine traditional farming wisdom with rigorous global export standards to deliver nature's best fertilizer.
              </p>
              <ul className="grid grid-cols-1 gap-4 pt-4">
                {[
                  "Phytosanitary Certified Exports",
                  "Sustainable Solar-Dried Processing",
                  "Direct From Verified Indian Farms",
                  "Eco-Friendly Packaging Solutions"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-earth-600 font-medium">
                    <div className="w-2 h-2 rounded-full bg-brand-400"></div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="btn btn-primary mt-6 px-10">Learn Our Story</Link>
            </div>
          </FadeIn>
        </div>
      </section>


      {/* Testimonials */}
      <section className="section-padding bg-earth-50">
        <div className="container-custom space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-sm font-bold text-brand-600 uppercase tracking-widest mb-4">Client Voices</h2>
            <h3 className="text-4xl font-display font-bold text-earth-900">What Global Partners Say</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <div key={t.id}>
                <FadeIn delay={i * 0.1}>
                  <div className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center space-y-6 border border-earth-100 italic">
                    <p className="text-xl text-earth-700 leading-relaxed overflow-hidden">
                      "{t.content}"
                    </p>
                    <div className="flex flex-col items-center space-y-2 pt-4 border-t border-earth-50 w-full non-italic">
                      <img src={t.image} alt={t.name} className="w-16 h-16 rounded-full object-cover grayscale hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                      <h5 className="font-bold text-earth-900">{t.name}</h5>
                      <p className="text-sm text-brand-600 font-medium">{t.role}</p>
                    </div>
                  </div>
                </FadeIn>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-brand-600 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0,0 C20,20 40,0 60,20 80,0 100,20 L100,100 L0,100 Z" fill="currentColor" />
              </svg>
            </div>
            
            <div className="relative z-10 max-w-3xl mx-auto space-y-8">
              <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">Ready to Switch to Organic Excellence?</h2>
              <p className="text-xl text-brand-100">Contact our export division for bulk inquiries and custom formulations.</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/contact" className="btn bg-white text-brand-600 hover:bg-brand-50 shadow-xl shadow-brand-900/20 py-4 px-10 text-lg">
                  Submit Inquiry
                </Link>
                <a href="tel:+919876543210" className="btn border-2 border-white/30 text-white hover:bg-white/10 py-4 px-10 text-lg">
                  Call Sales
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
