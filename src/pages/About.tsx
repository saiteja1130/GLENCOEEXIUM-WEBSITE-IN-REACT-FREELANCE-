import { Shield, Leaf, Globe, Award, Target, Users } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { FadeIn } from '../components/FadeIn';

export function About() {
  return (
    <div className="pb-24">
      <PageBanner 
        title="About Us" 
        breadcrumb="About Us" 
        bgImage="/images/Page%20Banner.png" 
      />
      {/* Hero */}
      <section className="relative  pb-20 mb-24 overflow-hidden bg-earth-50 border-b border-earth-100">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-100/40 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-yellow-100/30 rounded-full blur-[80px] -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

        <FadeIn className="container-custom px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-brand-100 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
                <span className="text-xs font-bold text-earth-600 uppercase tracking-widest text-[10px]">Global Organic Exporters</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-earth-900 leading-[1.1] tracking-tight">
                A Journey of <br />
                <span className="text-brand-600 relative inline-block mt-2">
                  Organic Transformation.
                  <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                  </svg>
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-earth-600 leading-relaxed max-w-lg">
                Founded on the principles of sustainability and traditional agricultural wisdom, Glencoeexium has grown from a regional producer to a trusted global exporter of premium organic fertilizers.
              </p>
              
              <div className="flex items-center gap-5 pt-4">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?img=${i+20}`} className="w-14 h-14 rounded-full border-4 border-earth-50 object-cover shadow-sm" referrerPolicy="no-referrer" />
                  ))}
                  <div className="w-14 h-14 rounded-full border-4 border-earth-50 bg-earth-100 flex items-center justify-center text-xs font-bold text-earth-600 z-10">+</div>
                </div>
                <div>
                  <p className="text-earth-900 font-bold">500+ Partners</p>
                  <p className="text-sm text-earth-500">Across the globe</p>
                </div>
              </div>
            </div>

            {/* Right Image Composition */}
            <div className="relative pl-6 lg:pl-0 lg:pr-6 pt-10 lg:pt-0">
              {/* Main Image */}
              <div className="relative z-10 w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-white">
                <img 
                  src="/images/Natural%20Fertilizers.png" 
                  alt="Organic Solutions"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" 
                />
              </div>

              {/* Stats Card Overlay */}
              <div className="absolute bottom-10 -left-6 z-20 bg-white p-6 rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-earth-100 flex items-center gap-5">
                <div className="w-14 h-14 bg-brand-50 rounded-xl flex items-center justify-center">
                  <Award className="text-brand-600 w-7 h-7" />
                </div>
                <div>
                  <p className="text-3xl font-display font-bold text-earth-900 leading-none">15<span className="text-brand-600">+</span></p>
                  <p className="text-[10px] font-bold text-earth-500 uppercase tracking-wider mt-1.5">Years Experience</p>
                </div>
              </div>
              
              {/* Abstract decorative element behind */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-200/50 rounded-full blur-2xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Vision & Mission */}
      <section className="bg-earth-100 py-24 mb-24">
        <div className="container-custom px-6 grid md:grid-cols-2 gap-12">
          <FadeIn>
            <div className="bg-white p-12 rounded-[16px] border border-earth-100 space-y-6 h-full">
              <div className="w-12 h-12 bg-earth-50 text-brand-600 rounded-lg flex items-center justify-center font-bold text-2xl">
                🎯
              </div>
              <h3 className="text-2xl font-bold text-brand-600 uppercase tracking-tight">Our Mission</h3>
              <p className="text-earth-500 leading-relaxed font-medium">
                "To revolutionize agriculture by providing the highest quality organic fertilizers, ensuring soil health for future generations while empowering local livestock farmers across the nation."
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="bg-brand-600 p-12 rounded-[16px] shadow-xl space-y-6 text-white h-full">
              <div className="w-12 h-12 bg-white/10 text-white rounded-lg flex items-center justify-center font-bold text-2xl">
                🌍
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-tight">Our Vision</h3>
              <p className="text-brand-100 leading-relaxed font-medium">
                "To be the global leader in bovine-derived organic exports, setting international benchmarks for quality, sustainability, and ethical trade in the agri-resource sector."
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Core Values */}
      <section className="container-custom px-6 mb-24">
        <FadeIn className="text-center mb-16 space-y-4">
          <h2 className="text-sm font-bold text-brand-600 uppercase tracking-widest">Principles We Live By</h2>
          <h3 className="text-4xl font-display font-bold text-earth-900">Our Core Values</h3>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: Shield, title: "Uncompromising Quality", desc: "Every batch undergoes rigorous testing to meet international standards before dispatch." },
            { icon: Leaf, title: "Environmental Ethics", desc: "Our processes are 100% natural, utilizing renewable energy and sun-drying methods." },
            { icon: Users, title: "Farmer Empowerment", desc: "We provide fair trade opportunities to local livestock farmers, supporting rural economies." },
            { icon: Award, title: "Global Excellence", desc: "Committed to delivering excellence across 20+ countries with world-class logistics." },
            { icon: Globe, title: "Sustainability", desc: "Advocating for long-term soil health and chemical-free agricultural ecosystems." },
            { icon: Shield, title: "Transparency", desc: "Open and ethical business practices with all our global distribution partners." }
          ].map((v, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="space-y-4">
                <div className="w-12 h-12 text-brand-600"><v.icon size={44} strokeWidth={1.5} /></div>
                <h4 className="text-xl font-display font-bold text-earth-900">{v.title}</h4>
                <p className="text-earth-500 leading-relaxed">{v.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}
