import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Leaf,
  ShieldCheck,
  Globe,
  Truck,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";
import { products, testimonials } from "../data";

const slides = [
  {
    tag: "Fresh Mangoes",
    title: "Premium Handpicked Organic Mangoes",
    description:
      "Experience the sweet, juicy goodness of our farm-fresh, sun-ripened authentic premium mangoes.",
    image: "/images/mangoes_banner.png",
  },
  {
    tag: "Natural Fertilizers",
    title: "Premium Natural Cow Dung Products",
    description:
      "High-grade organic fertilizers sourced from heritage Indian cattle to revitalize your soil.",
    image: "/images/Natural%20Fertilizers.png",
  },
  {
    tag: "Premium Produce",
    title: "Fresh Quality Fruits And Vegetables",
    description:
      "Farm-fresh, nutrient-rich produce handpicked and sorted for the finest global kitchens.",
    image: "/images/Premium%20Produce.png",
  },
  {
    tag: "Global Logistics",
    title: "Trusted Agricultural Export Partner",
    description:
      "Seamless international supply chain delivering excellence from Indian farms to the world.",
    image: "/images/Global%20Logistics.png",
  },
];

import { FadeIn } from "../components/FadeIn";

export function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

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
                  className="flex flex-wrap gap-4 items-center"
                >
                  <span className="bg-brand-500/90 text-white px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] shadow-lg backdrop-blur-sm">
                    {slides[currentSlide].tag}
                  </span>
                  <span className="bg-yellow-400/90 text-brand-950 px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.15em] shadow-lg backdrop-blur-sm flex items-center gap-2 border border-yellow-300/50">
                    <Star size={14} className="fill-brand-950" />
                    BEST QUALITY IN INDIA
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight drop-shadow-2xl"
                >
                  {slides[currentSlide].title.split(" ").map((word, i) => (
                    <span
                      key={i}
                      className={i % 2 !== 0 ? "text-brand-300" : ""}
                    >
                      {word}{" "}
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
                    <ArrowRight
                      size={18}
                      className="group-hover:translate-x-1 transition-transform"
                    />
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
                className={`h-1 transition-all duration-500 rounded-full ${i === currentSlide ? "w-12 bg-brand-400" : "w-4 bg-white/30 hover:bg-white/50"}`}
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
              <h2 className="text-2xl font-bold text-brand-600">
                Featured Products
              </h2>
              <p className="text-sm text-earth-500 font-medium">
                Pure, processed, and quality-tested for international standards.
              </p>
            </div>
            <Link
              to="/products"
              className="text-brand-600 font-bold text-sm hover:underline"
            >
              View All Products
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 3).map((product, i) => (
              <div key={product.id}>
                <FadeIn delay={i * 0.1}>
                  <Link
                    to={`/products/${product.id}`}
                    className="group block border border-earth-100/60 p-5 rounded-[16px] hover:shadow-sleek transition-all duration-300 bg-white"
                  >
                    <div className="aspect-[16/9] bg-earth-100/50 rounded-xl overflow-hidden mb-5">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="space-y-3">
                      <h4 className="text-lg font-bold text-earth-900 group-hover:text-brand-600 transition-colors uppercase tracking-tight">
                        {product.name}
                      </h4>

                      <div className="inline-flex items-center gap-1.5 bg-yellow-50 text-yellow-700 border border-yellow-200/60 px-2.5 py-1 rounded-md w-max">
                        <Star
                          size={12}
                          className="fill-yellow-500 text-yellow-500"
                        />
                        <span className="text-[9px] font-bold uppercase tracking-wider">
                          No 1 Quality • Best In India
                        </span>
                      </div>

                      <p className="text-xs text-earth-500 line-clamp-2 leading-relaxed font-medium">
                        {product.shortDescription}
                      </p>
                      <span className="tag-organic scale-90 -ml-1 mt-1 inline-block">
                        BEST SELLER
                      </span>
                    </div>
                  </Link>
                </FadeIn>
              </div>
            ))}
          </div>

          {/* Full Range Notice - REDESIGNED PREMIUM VERSION */}
          <FadeIn delay={0.4}>
            <div className="relative mt-20 group">
              <div className="absolute inset-0 bg-brand-600 rounded-[2rem] transform -rotate-1 group-hover:rotate-0 transition-transform duration-500"></div>
              <div className="relative bg-earth-900 rounded-[2rem] p-8 md:p-14 overflow-hidden shadow-2xl">
                {/* Background Decorative Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-600/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2"></div>

                <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                  <div className="space-y-8">
                    <div className="inline-flex items-center gap-2 bg-brand-600/20 border border-brand-500/30 px-4 py-2 rounded-full">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-yellow-400">
                        Global Sourcing Power
                      </span>
                    </div>

                    <h3 className="text-4xl font-display font-bold text-white leading-tight">
                      Beyond the List:{" "}
                      <span className="text-yellow-400">Everything</span> Indian
                      Agriculture Offers.
                    </h3>

                    <div className="space-y-6 text-earth-300 text-lg leading-relaxed font-medium">
                      <p>
                        At <span className="text-white font-bold">GLENCOE EXIM</span>, our products are just the beginning—we deliver quality, reliability, and lasting partnerships. We go beyond standard offerings to deliver tailored agricultural solutions that connect the richness of India’s fertile lands with your unique global requirements.
                      </p>
                      <p>
                        With deep sourcing networks and a commitment to quality, we ensure consistent supply across a wide range of varieties—meeting 100% of your specific needs, no matter how diverse or specialized. From farm to export, every step is managed with precision, transparency, and reliability.
                      </p>
                      <p>
                        Partner with <span className="text-white font-bold">GLENCOE EXIM</span> to experience seamless sourcing, dependable quality, and a supply chain designed to support your business growth worldwide.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-4 pt-4">
                      <Link
                        to="/contact"
                        className="btn bg-yellow-400 text-brand-950 hover:bg-yellow-500 px-8 py-4 text-sm font-black uppercase tracking-widest rounded-xl"
                      >
                        Inquire Custom Order
                      </Link>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { icon: "🥭", label: "All Fruits", sub: "Any Variety" },
                      {
                        icon: "🥦",
                        label: "All Veggies",
                        sub: "Fresh Sourced",
                      },
                      { icon: "🦐", label: "All Marine", sub: "Export Grade" },
                      { icon: "🌶️", label: "All Spices", sub: "Pure Ground" },
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-all duration-300 group/item"
                      >
                        <div className="text-3xl mb-4 group-hover/item:scale-110 transition-transform">
                          {item.icon}
                        </div>
                        <div className="text-white font-bold uppercase tracking-widest text-xs mb-1">
                          {item.label}
                        </div>
                        <div className="text-brand-400 text-[9px] font-bold uppercase tracking-widest">
                          {item.sub}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* About Preview */}
      <section className="section-padding bg-[#f9faf8]">
        <div className="container-custom grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div className="relative">
              <div className="w-full h-[400px] bg-brand-400 rounded-[24px] overflow-hidden shadow-[20px_20px_0_theme(colors.brand.100)]">
                <img
                  src="/images/Decades%20of%20Excellence.png"
                  alt="Farmer"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-6 -right-6 bg-yellow-400 text-brand-950 p-5 rounded-2xl shadow-2xl z-10 border-4 border-white flex flex-col items-center justify-center"
              >
                <Star size={24} className="fill-brand-950 mb-1" />
                <span className="text-[10px] font-black uppercase tracking-tighter text-center leading-tight">
                  No. 1 Quality
                  <br />
                  IN INDIA
                </span>
              </motion.div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="space-y-6">
              <span className="tag-organic">Who We Are</span>
              <h3 className="text-4xl font-bold text-brand-600 leading-tight">
                India's Trusted Exporter of Premium Agricultural Products
              </h3>
              <div className="space-y-4 text-lg text-earth-500 leading-relaxed">
                <p>
                  We specialize in producing and exporting high-quality, 100%
                  organic products sourced directly from rural farms in India
                  under <span className="font-bold text-earth-900">GLENCOE EXIM</span>. 
                  Our products are naturally processed, chemical-free, and widely used for 
                  agriculture, culinary excellence, and sustainable living across global markets.
                </p>
                <p>
                  The company is led by <span className="font-bold text-earth-900">Nampally Vishnu Varma</span> 
                  (DEGREE BCOM) and <span className="font-bold text-earth-900">Chilla Sravan Kumar Yadav</span> (BBA), 
                  Directors, who together ensure strong leadership and operational excellence.
                </p>
                {/* <p>
                  With a strong commitment to quality and sustainability, we follow traditional 
                  sun-drying and hygienic processing methods to preserve the natural properties 
                  of our products. Each batch is carefully inspected to maintain purity, 
                  consistency, and meet exact export-grade standards while meeting global requirements.
                </p> */}
              </div>

              <ul className="grid grid-cols-2 gap-4 pt-2">
                {[
                  "100% Organic",
                  "Sun-Dried Quality",
                  "Chemical-Free",
                  "Global Export",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-earth-600 font-bold text-sm"
                  >
                    <div className="w-5 h-5 rounded-full bg-brand-100 flex items-center justify-center text-brand-600">
                      <ShieldCheck size={14} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="btn btn-primary mt-6 px-10">
                More About Us
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="pt-20 pb-10 bg-white border-t border-earth-100">
        <div className="container-custom space-y-16">
          <div className="text-center max-w-2xl mx-auto px-6">
            <h2 className="text-sm font-bold text-brand-600 uppercase tracking-widest mb-4">
              Our Unique Advantages
            </h2>
            <h3 className="text-4xl font-display font-bold text-earth-900">
              Why Choose Us
            </h3>
          </div>
          <div className="grid p-4 grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
            {[
              {
                icon: <Leaf className="text-brand-600" />,
                title: "Farm-Sourced Quality",
                desc: "Sourced directly from farms and processed naturally to maintain purity and quality.",
              },
              {
                icon: <ShieldCheck className="text-brand-600" />,
                title: "Natural Processing",
                desc: "Carefully sun-dried and prepared without chemicals for safe and eco-friendly use.",
              },
              {
                icon: <Truck className="text-brand-600" />,
                title: "Export-Ready Packaging",
                desc: "Export-ready products with bulk supply options and flexible packaging solutions.",
              },
              {
                icon: <Globe className="text-brand-600" />,
                title: "Trusted Worldwide",
                desc: "Trusted by international clients for consistent quality and timely global delivery.",
              },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-earth-900 text-lg leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-sm text-earth-500 leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 pt-12 bg-white overflow-hidden">
        <div className="space-y-16">
          <div className="text-center">
            <h3 className="text-3xl font-display font-bold text-earth-900">
              Certified Excellence
            </h3>
          </div>
          <div className="relative">
            <motion.div
              className="flex items-center gap-16 md:gap-32 w-max px-12"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {[
                { src: "/images/certs/iec.png", alt: "IEC" },
                { src: "/images/certs/ice-gate.png", alt: "Ice-Gate" },
                { src: "/images/certs/apeda.png", alt: "APEDA" },
                { src: "/images/certs/fssai.png", alt: "FSSAI" },
                { src: "/images/certs/fieo.png", alt: "FIEO" },
                { src: "/images/certs/sbi.png", alt: "SBI" },
                { src: "/images/certs/msme.png", alt: "MSME" },
                { src: "/images/certs/itd.png", alt: "ITD" },
                { src: "/images/certs/iso.png", alt: "ISO" },
              ]
                .concat([
                  { src: "/images/certs/iec.png", alt: "IEC" },
                  { src: "/images/certs/ice-gate.png", alt: "Ice-Gate" },
                  { src: "/images/certs/apeda.png", alt: "APEDA" },
                  { src: "/images/certs/fssai.png", alt: "FSSAI" },
                  { src: "/images/certs/fieo.png", alt: "FIEO" },
                  { src: "/images/certs/sbi.png", alt: "SBI" },
                  { src: "/images/certs/msme.png", alt: "MSME" },
                  { src: "/images/certs/itd.png", alt: "ITD" },
                  { src: "/images/certs/iso.png", alt: "ISO" },
                ])
                .map((cert, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0 transition-all duration-500"
                  >
                    <img
                      src={cert.src}
                      alt={cert.alt}
                      className="h-16 md:h-20 w-auto object-contain"
                      onError={(e) => (e.currentTarget.style.display = "none")}
                    />
                  </div>
                ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-earth-50 overflow-hidden">
        <div className="space-y-16">
          <div className="text-center max-w-2xl mx-auto px-6">
            <h2 className="text-sm font-bold text-brand-600 uppercase tracking-widest mb-4">
              Client Voices
            </h2>
            <h3 className="text-4xl font-display font-bold text-earth-900">
              What Global Partners Say
            </h3>
          </div>

          <div className="relative">
            <motion.div
              className="flex gap-8 w-max"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 60,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {[...testimonials, ...testimonials].map((t, i) => (
                <div
                  key={`${t.id}-${i}`}
                  className="w-[350px] md:w-[450px] flex-shrink-0"
                >
                  <div className="bg-white p-8 md:p-10 h-full rounded-[2.5rem] shadow-sm hover:shadow-lg transition-all flex flex-col items-center text-center space-y-6 border border-earth-100 italic group">
                    <p className="text-lg text-earth-700 leading-relaxed overflow-hidden line-clamp-4">
                      "{t.content}"
                    </p>
                    <div className="flex flex-col items-center space-y-2 pt-4 border-t border-earth-50 w-full non-italic mt-auto">
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-16 h-16 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all border-2 border-transparent group-hover:border-brand-400"
                        referrerPolicy="no-referrer"
                      />
                      <h5 className="font-bold text-earth-900">{t.name}</h5>
                      <p className="text-sm text-brand-600 font-medium">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-brand-600 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <svg
                className="w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,0 C20,20 40,0 60,20 80,0 100,20 L100,100 L0,100 Z"
                  fill="currentColor"
                />
              </svg>
            </div>

            <div className="relative z-10 max-w-3xl mx-auto space-y-8">
              <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">
                Ready to Switch to Organic Excellence?
              </h2>
              <p className="text-xl text-brand-100">
                Contact our export division for bulk inquiries and custom
                formulations.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  to="/contact"
                  className="btn bg-white text-brand-600 hover:bg-brand-50 shadow-xl shadow-brand-900/20 py-4 px-10 text-lg"
                >
                  Submit Inquiry
                </Link>
                <a
                  href="tel:+916309171771"
                  className="btn border-2 border-white/30 text-white hover:bg-white/10 py-4 px-10 text-lg"
                >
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
