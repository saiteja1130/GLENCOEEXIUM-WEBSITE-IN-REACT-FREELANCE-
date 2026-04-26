import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { products } from '../data';
import { ChevronRight, ShieldCheck, Box, Leaf, ArrowLeft, Send, Star } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { FadeIn } from '../components/FadeIn';

export function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center p-20">
        <div className="text-center space-y-6">
          <h1 className="text-4xl font-display font-bold">Product Not Found</h1>
          <Link to="/products" className="btn btn-primary">Back to Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20">
      <PageBanner 
        title={product.name} 
        breadcrumb="Product Details" 
        bgImage="/images/Page%20Banner.png" 
      />
      <div className="container-custom px-6">
        <Link to="/products" className="inline-flex items-center gap-2 text-earth-500 hover:text-brand-600 mb-12 group transition-colors">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Back to Listings
        </Link>
        
        <div className="grid lg:grid-cols-2 gap-16">
          <FadeIn className="space-y-8">
            <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl bg-white border border-earth-100">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-3xl bg-white border border-earth-100 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center">
                  <Leaf size={24} />
                </div>
                <div>
                  <p className="text-xs text-earth-500 font-bold uppercase tracking-wider">Purity</p>
                  <p className="font-bold text-earth-900">100% Bio</p>
                </div>
              </div>
              <div className="p-6 rounded-3xl bg-white border border-earth-100 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-earth-50 text-earth-600 flex items-center justify-center">
                  <Box size={24} />
                </div>
                <div>
                  <p className="text-xs text-earth-500 font-bold uppercase tracking-wider">Packaging</p>
                  <p className="font-bold text-earth-900">Eco-Safe</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="space-y-10">
            <div className="space-y-4">
              <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 text-brand-600 text-sm font-bold tracking-wide uppercase">
                {product.category}
              </span>
              <h1 className="text-5xl md:text-6xl font-display font-bold text-earth-900">{product.name}</h1>
              
              <div className="inline-flex items-center gap-2 bg-yellow-50 text-yellow-700 border border-yellow-200/60 px-4 py-2 rounded-xl">
                <Star size={18} className="fill-yellow-500 text-yellow-500" />
                <span className="text-xs font-bold uppercase tracking-widest text-brand-900">No 1 Quality • Best In India</span>
              </div>

              <p className="text-lg text-earth-600 leading-relaxed pt-4">
                {product.fullDescription}
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-display font-bold text-earth-900 flex items-center gap-3">
                Key Features
                <div className="h-0.5 w-12 bg-brand-200"></div>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-earth-50 group hover:bg-brand-50 transition-colors">
                    <ShieldCheck size={20} className="mt-0.5 text-brand-600" />
                    <span className="text-earth-700 font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-display font-bold text-earth-900 flex items-center gap-3">
                Technical Specifications
                <div className="h-0.5 w-12 bg-brand-200"></div>
              </h3>
              <div className="overflow-hidden rounded-3xl border border-earth-100">
                {Object.entries(product.specifications).map(([key, value], i) => (
                  <div
                    key={key}
                    className={`flex justify-between items-center p-5 ${
                      i % 2 === 0 ? 'bg-white' : 'bg-earth-50'
                    }`}
                  >
                    <span className="text-earth-500 font-medium">{key}</span>
                    <span className="text-earth-900 font-bold">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="btn btn-primary px-10 py-5 text-lg group w-full sm:w-auto">
                Inquire Now
                <Send size={20} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
              <a 
                href={`https://wa.me/+916309171771?text=Hi! I would like to inquire about the ${encodeURIComponent(product.name)} from Glencoee xim.`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-outline border-earth-200 text-earth-700 font-bold tracking-tight px-10 py-5 text-lg w-full sm:w-auto"
              >
                WhatsApp Inquiry
              </a>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Recommended Products */}
      <section className="mt-40 bg-earth-100 py-20">
        <div className="container-custom px-6">
          <div className="flex items-end justify-between mb-12">
            <h2 className="text-4xl font-display font-bold text-earth-900">Other Organic Solutions</h2>
            <Link to="/products" className="text-brand-600 font-bold flex items-center gap-2 hover:gap-4 transition-all">
              View All <ChevronRight size={20} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.filter(p => p.id !== id).slice(0, 3).map((p, i) => (
              <FadeIn key={p.id} delay={i * 0.1}>
                <Link to={`/products/${p.id}`} className="group block bg-white rounded-[2rem] p-4 shadow-sm hover:shadow-xl transition-all duration-500 h-full">
                  <div className="aspect-video rounded-[1.5rem] overflow-hidden mb-6">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="px-2 pb-2">
                    <h4 className="text-xl font-display font-bold text-earth-900 group-hover:text-brand-600 transition-colors uppercase tracking-tight">{p.name}</h4>
                    <p className="text-sm text-earth-500 mt-2 line-clamp-2">{p.shortDescription}</p>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
