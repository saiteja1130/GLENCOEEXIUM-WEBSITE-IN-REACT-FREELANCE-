import React from 'react';
import { motion } from 'motion/react';
import { Leaf, ShieldCheck, Globe, Truck } from 'lucide-react';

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

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-earth-50 relative mt-auto border-t border-earth-100 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-100/50 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-yellow-100/40 rounded-full blur-[80px] -translate-x-1/4 translate-y-1/3"></div>
      </div>
      
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="tag-organic mb-4 inline-block">Why Choose Us</span>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-earth-900 leading-[1.1]">
                Bridging Quality<br/>
                <span className="text-brand-600">And Sustainability.</span>
              </h3>
            </div>
            <p className="text-lg text-earth-600 leading-relaxed max-w-md">
              We stand at the intersection of traditional agricultural wisdom and modern export standards, delivering uncompromising quality directly from our farms to your business.
            </p>
            <div className="pt-4 flex gap-8">
              <div className="flex flex-col gap-1 border-l-2 border-brand-500 pl-4">
                <span className="text-3xl font-bold text-earth-900">20+</span>
                <span className="text-sm font-medium text-earth-500 uppercase tracking-wider">Years Exp.</span>
              </div>
              <div className="flex flex-col gap-1 border-l-2 border-brand-500 pl-4">
                <span className="text-3xl font-bold text-earth-900">100%</span>
                <span className="text-sm font-medium text-earth-500 uppercase tracking-wider">Organic</span>
              </div>
            </div>
          </div>

          {/* Right Cards Grid */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6 relative">
            {[
              { icon: Leaf, title: "100% Organic", desc: "No chemicals, no additives. Pure bovine derivatives naturally processed for optimal soil health." },
              { icon: ShieldCheck, title: "Export Grade", desc: "Compliant with rigorous international phytosanitary and agricultural export regulations." },
              { icon: Globe, title: "Global Reach", desc: "Decades of proven experience in navigating international logistics and seamless custom clearances." },
              { icon: Truck, title: "Reliability", desc: "Unwavering commitment to strict delivery timelines and handling large-volume bulk fulfillment." }
            ].map((feature, i) => (
              <FadeIn delay={i * 0.15} key={i}>
                <div className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-sleek border border-earth-100/60 transition-all duration-300 h-full relative overflow-hidden flex flex-col justify-between">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-50 rounded-bl-full transition-transform duration-700 group-hover:scale-110 content-[''] pointer-events-none -mr-8 -mt-8"></div>
                  <div className="relative z-10 flex flex-col gap-6">
                    <div className="w-14 h-14 bg-earth-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white rounded-[1.25rem] flex items-center justify-center transition-colors duration-500">
                      <feature.icon size={28} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-earth-900 mb-3 group-hover:text-brand-600 transition-colors">{feature.title}</h4>
                      <p className="text-sm text-earth-500 leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
