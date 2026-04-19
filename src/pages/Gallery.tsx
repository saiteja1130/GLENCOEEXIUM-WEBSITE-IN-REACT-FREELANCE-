import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { galleryImages } from '../data';
import { X, Search } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // We only show the first 6 images as requested
  const displayedImages = galleryImages.slice(0, 6);

  return (
    <div className="pb-24">
      <PageBanner 
        title="Visual Insights" 
        breadcrumb="Gallery" 
        bgImage="/images/Page%20Banner.png" 
      />
      <div className="container-custom px-6 space-y-16">


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode='popLayout'>
            {displayedImages.map((image) => (
              <motion.div
                layout
                key={image.id}
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group relative cursor-pointer"
                onClick={() => setSelectedImage(image.url)}
              >
                <div className="aspect-[4/3] rounded-[16px] overflow-hidden shadow-sm hover:shadow-sleek transition-all duration-500 bg-earth-200">
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
                    <Search size={32} className="text-white scale-75 group-hover:scale-100 transition-transform duration-500" />
                  </div>
                </div>
                <div className="mt-5 px-1 space-y-1 text-center">
                  <span className="text-[10px] font-bold text-brand-600 uppercase tracking-[0.2em]">{image.category}</span>
                  <h3 className="text-sm font-bold text-earth-900 uppercase tracking-tight">{image.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-earth-900/90 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-8 right-8 text-white p-2" onClick={() => setSelectedImage(null)}><X size={40} /></button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={selectedImage}
              className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
              referrerPolicy="no-referrer"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
