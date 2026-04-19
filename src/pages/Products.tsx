import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { products } from '../data';
import { ArrowRight, BadgeCheck } from 'lucide-react';

export function Products() {
  return (
    <div className="pb-24">
      <div className="container-custom px-6">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="tag-organic">Premium Catalogue</span>
          <h1 className="text-5xl font-bold text-brand-600">Our Organic Portfolio</h1>
          <p className="text-lg text-earth-500 font-medium leading-relaxed">High-performance natural fertilizers and organic derivatives processed with precision for the global market.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <Link to={`/products/${product.id}`} className="block h-full bg-white rounded-[16px] p-5 shadow-sm hover:shadow-sleek transition-all duration-300 border border-earth-100/60 hover:border-brand-300">
                <div className="aspect-[16/9] rounded-xl overflow-hidden mb-8 relative bg-earth-100/50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="tag-organic bg-white/90 backdrop-blur-md shadow-sm">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="px-3 pb-4 space-y-4">
                  <h3 className="text-xl font-bold text-earth-900 group-hover:text-brand-600 transition-colors uppercase tracking-tight">{product.name}</h3>
                  <p className="text-earth-500 leading-relaxed text-sm line-clamp-2 font-medium">
                    {product.shortDescription}
                  </p>
                  <div className="flex items-center justify-between pt-6 border-t border-earth-50">
                    <span className="text-[10px] font-bold text-earth-300 uppercase tracking-widest flex items-center gap-1">
                      <BadgeCheck size={14} className="text-brand-400" />
                      Export Quality
                    </span>
                    <span className="text-brand-600 font-bold text-xs uppercase tracking-wider flex items-center gap-1 group-hover:gap-2 transition-all">
                      View Details <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
