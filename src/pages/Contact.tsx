import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, MessageSquare } from 'lucide-react';

export function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', company: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => setIsSent(false), 5000);
    setFormState({ name: '', email: '', phone: '', company: '', message: '' });
  };

  return (
    <div className="pb-24 pt-12">
      <div className="container-custom px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-12">
            <div className="space-y-4">
              <span className="tag-organic">Connect With Us</span>
              <h1 className="text-5xl font-bold text-brand-600 leading-tight">Let's Grow Your Organic Future Together.</h1>
              <p className="text-lg text-earth-500 font-medium max-w-lg leading-relaxed">Whether you're a distributor, farm owner, or retail partner, we're here to provide the best organic solutions for your needs.</p>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white rounded-xl shadow-sm border border-earth-100 flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-[10px] text-earth-400 font-extrabold uppercase tracking-[0.2em]">Call Our Sales Team</p>
                  <p className="text-xl font-bold text-earth-900">+91 98765 43211</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white rounded-xl shadow-sm border border-earth-100 flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-[10px] text-earth-400 font-extrabold uppercase tracking-[0.2em]">Email Inquiry</p>
                  <p className="text-xl font-bold text-earth-900">exports@glencoeexium.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white rounded-xl shadow-sm border border-earth-100 flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-[10px] text-earth-400 font-extrabold uppercase tracking-[0.2em]">Head Office</p>
                  <p className="text-xl font-bold text-earth-900">Gujarat, India</p>
                </div>
              </div>
            </div>

            <div className="bg-earth-100/50 p-8 rounded-[16px] border border-earth-100">
               <h4 className="text-sm font-bold text-brand-600 mb-2 uppercase tracking-tight flex items-center gap-2">
                 <MessageSquare size={18} />
                 Global Distribution
               </h4>
               <p className="text-sm text-earth-500 font-medium leading-relaxed">We ship to USA, Europe, Southeast Asia, and Middle East. Custom packaging and labeling available for bulk orders.</p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-10 md:p-12 rounded-[24px] shadow-sleek border border-earth-100/60"
          >
            <h3 className="text-2xl font-bold text-brand-600 mb-8 uppercase tracking-tight">Quick Inquiry Form</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-earth-400 uppercase tracking-widest ml-1">Full Name</label>
                  <input
                    required
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-earth-50/50 border border-earth-100 rounded-xl px-4 py-3.5 focus:ring-1 focus:ring-brand-300 transition-all font-medium text-earth-900 outline-none"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-earth-400 uppercase tracking-widest ml-1">Email Address</label>
                  <input
                    required
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-earth-50/50 border border-earth-100 rounded-xl px-4 py-3.5 focus:ring-1 focus:ring-brand-300 transition-all font-medium text-earth-900 outline-none"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-earth-400 uppercase tracking-widest ml-1">Phone Number</label>
                  <input
                    type="text"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="w-full bg-earth-50/50 border border-earth-100 rounded-xl px-4 py-3.5 focus:ring-1 focus:ring-brand-300 transition-all font-medium text-earth-900 outline-none"
                    placeholder="+1 234 567 890"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-earth-400 uppercase tracking-widest ml-1">Company (Optional)</label>
                  <input
                    type="text"
                    value={formState.company}
                    onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                    className="w-full bg-earth-50/50 border border-earth-100 rounded-xl px-4 py-3.5 focus:ring-1 focus:ring-brand-300 transition-all font-medium text-earth-900 outline-none"
                    placeholder="EcoFarm Ltd."
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-earth-400 uppercase tracking-widest ml-1">Your Message</label>
                <textarea
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full bg-earth-50/50 border border-earth-100 rounded-xl px-4 py-3.5 focus:ring-1 focus:ring-brand-300 transition-all font-medium text-earth-900 outline-none resize-none"
                  placeholder="Tell us about your requirements..."
                />
              </div>

              <button
                type="submit"
                className="w-full btn btn-primary py-4 text-sm group"
              >
                {isSent ? "Inquiry Sent Successfully!" : "Submit Your Inquiry"}
                <Send size={18} className={`ml-2 transition-all ${isSent ? 'scale-0 opacity-0' : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'}`} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
