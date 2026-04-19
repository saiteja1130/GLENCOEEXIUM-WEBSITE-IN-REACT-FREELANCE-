import { motion } from 'motion/react';
import { Shield, Leaf, Globe, Award, Target, Users } from 'lucide-react';

export function About() {
  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="container-custom px-6 mb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center pt-12">
          <div className="space-y-8">
            <span className="tag-organic">Global Organic Exporters</span>
            <h1 className="text-5xl md:text-6xl font-bold text-brand-600 leading-tight">
              A Journey of Organic Transformation.
            </h1>
            <p className="text-xl text-earth-500 leading-relaxed font-medium">
              Founded on the principles of sustainability and traditional agricultural wisdom, Glencoeexium has grown from a regional producer to a trusted global exporter of premium organic fertilizers.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-12 h-12 rounded-full border-2 border-white object-cover grayscale" referrerPolicy="no-referrer" />
                ))}
              </div>
              <p className="text-sm text-earth-400 font-bold uppercase tracking-wider">Joined by 500+ global partners</p>
            </div>
          </div>
          <div className="relative pr-8">
            <div className="relative w-full aspect-[4/5] bg-brand-400 rounded-[24px] overflow-hidden shadow-[20px_20px_0_theme(colors.brand.100)]">
              <img src="https://images.unsplash.com/photo-1592919016327-51968d9d5ca4?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale opacity-70" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-brand-600 text-white p-8 rounded-2xl shadow-xl">
              <p className="text-4xl font-bold tracking-tight">15+</p>
              <p className="text-[10px] opacity-80 uppercase tracking-[0.2em] font-bold">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-earth-100 py-24 mb-24">
        <div className="container-custom px-6 grid md:grid-cols-2 gap-12">
          <div className="bg-white p-12 rounded-[16px] border border-earth-100 space-y-6">
            <div className="w-12 h-12 bg-earth-50 text-brand-600 rounded-lg flex items-center justify-center font-bold text-2xl">
              🎯
            </div>
            <h3 className="text-2xl font-bold text-brand-600 uppercase tracking-tight">Our Mission</h3>
            <p className="text-earth-500 leading-relaxed font-medium">
              "To revolutionize agriculture by providing the highest quality organic fertilizers, ensuring soil health for future generations while empowering local livestock farmers across the nation."
            </p>
          </div>
          <div className="bg-brand-600 p-12 rounded-[16px] shadow-xl space-y-6 text-white">
            <div className="w-12 h-12 bg-white/10 text-white rounded-lg flex items-center justify-center font-bold text-2xl">
              🌍
            </div>
            <h3 className="text-2xl font-bold uppercase tracking-tight">Our Vision</h3>
            <p className="text-brand-100 leading-relaxed font-medium">
              "To be the global leader in bovine-derived organic exports, setting international benchmarks for quality, sustainability, and ethical trade in the agri-resource sector."
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="container-custom px-6 mb-24">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-sm font-bold text-brand-600 uppercase tracking-widest">Principles We Live By</h2>
          <h3 className="text-4xl font-display font-bold text-earth-900">Our Core Values</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: Shield, title: "Uncompromising Quality", desc: "Every batch undergoes rigorous testing to meet international standards before dispatch." },
            { icon: Leaf, title: "Environmental Ethics", desc: "Our processes are 100% natural, utilizing renewable energy and sun-drying methods." },
            { icon: Users, title: "Farmer Empowerment", desc: "We provide fair trade opportunities to local livestock farmers, supporting rural economies." },
            { icon: Award, title: "Global Excellence", desc: "Committed to delivering excellence across 20+ countries with world-class logistics." },
            { icon: Globe, title: "Sustainability", desc: "Advocating for long-term soil health and chemical-free agricultural ecosystems." },
            { icon: Shield, title: "Transparency", desc: "Open and ethical business practices with all our global distribution partners." }
          ].map((v, i) => (
            <div key={i} className="space-y-4">
              <div className="w-12 h-12 text-brand-600"><v.icon size={44} strokeWidth={1.5} /></div>
              <h4 className="text-xl font-display font-bold text-earth-900">{v.title}</h4>
              <p className="text-earth-500 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
