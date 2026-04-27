import { Link, useLocation } from 'react-router-dom';
import { products } from '../data';
import { ArrowRight, BadgeCheck, Star } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { FadeIn } from '../components/FadeIn';
import { useEffect } from 'react';

export function Products() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.replace('#', ''));
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [hash]);

  // Group products by category
  const groupedProducts = products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = [];
    }
    acc[product.category].push(product);
    return acc;
  }, {} as Record<string, typeof products>);

  // Determine an explicit order matching the requested lists
  const categoryOrder = [
    "Fruits",
    "Vegetables",
    "Spices",
    "Coffee & Tea",
    "Marine Products",
    "Organic Fertilizers & Others"
  ];

  const categories = Object.keys(groupedProducts).sort((a, b) => {
    const i = categoryOrder.indexOf(a);
    const j = categoryOrder.indexOf(b);
    if (i === -1 && j === -1) return 0;
    if (i === -1) return 1;
    if (j === -1) return -1;
    return i - j;
  });

  return (
    <div className="pb-24">
      <PageBanner 
        title="Our Products" 
        breadcrumb="Our Products" 
        bgImage="/images/Page%20Banner.png" 
      />
      <div className="container-custom px-6 space-y-12">
        <FadeIn delay={0.2}>
          <div className="relative mb-16 overflow-hidden">
            <div className="bg-earth-900 rounded-[2.5rem] p-10 md:p-16 relative overflow-hidden border border-brand-900 shadow-2xl">
              {/* Abstract Background Art */}
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-600/10 rounded-full blur-[100px] -translate-y-1/2"></div>
              
              <div className="relative z-10 grid lg:grid-cols-3 gap-12 items-center">
                <div className="lg:col-span-2 space-y-6">
                  <div className="inline-flex items-center gap-3 bg-yellow-400/10 border border-yellow-400/20 px-5 py-2 rounded-full">
                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-[11px] font-black uppercase tracking-[0.3em] text-yellow-400">Total Selection Commitment</span>
                  </div>
                  
                  <h2 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight">
                    Every Variety. <span className="text-brand-400">Every Source.</span> <span className="text-yellow-400 italic">Everywhere.</span>
                  </h2>
                  
                  <p className="text-earth-300 text-xl leading-relaxed font-medium max-w-3xl">
                    While our catalog showcases excellence, we facilitate the export of **all Indian varieties** of fruits, vegetables, marine products, and spices. We are your one-stop bridge to India's agricultural diversity.
                  </p>
                </div>
                
                <div className="flex flex-col gap-4">
                  {[
                    '✓ All Seasonal Fruits Variety',
                    '✓ All Leafy & Root Vegetables',
                    '✓ Full Range Marine Seafood',
                    '✓ Complete Indian Spice Library'
                  ].map((text, i) => (
                    <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 px-6 py-4 rounded-xl text-brand-50 text-sm font-bold uppercase tracking-widest hover:bg-brand-600/20 transition-colors cursor-default">
                      {text}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
        {categories.map((category) => (
          <div key={category} id={category.toLowerCase().replace(/\s+/g, '-')} className="space-y-8 pt-20 -mt-20">
            <div className="border-b border-earth-200 pb-4">
              <h2 className="text-3xl font-display font-bold text-brand-700">{category}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {groupedProducts[category].map((product, i) => (
                <FadeIn
                  key={product.id}
                  delay={i * 0.1}
                  className="group h-full"
                >
                  <Link to={`/products/${product.id}`} className="block h-full bg-white rounded-[16px] p-5 shadow-sm hover:shadow-sleek transition-all duration-300 border border-earth-100/60 hover:border-brand-300">
                    <div className="aspect-[16/9] rounded-xl overflow-hidden mb-6 relative bg-earth-100/50">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="tag-organic bg-white/90 backdrop-blur-md shadow-sm">
                          {product.category}
                        </span>
                      </div>
                    </div>
                    <div className="px-3 pb-4 space-y-3">
                      <h3 className="text-xl font-bold text-earth-900 group-hover:text-brand-600 transition-colors uppercase tracking-tight">{product.name}</h3>
                      
                      <div className="inline-flex items-center gap-1.5 bg-yellow-50 text-yellow-700 border border-yellow-200/60 px-2.5 py-1 rounded-md">
                        <Star size={14} className="fill-yellow-500 text-yellow-500" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">No 1 Quality • Best In India</span>
                      </div>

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
                </FadeIn>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
