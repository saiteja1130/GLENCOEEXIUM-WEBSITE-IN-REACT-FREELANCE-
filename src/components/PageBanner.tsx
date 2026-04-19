import { Link } from 'react-router-dom';

interface PageBannerProps {
  title: string;
  breadcrumb: string;
  bgImage: string;
}

export function PageBanner({ title, breadcrumb, bgImage }: PageBannerProps) {
  return (
    <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden mb-16 -mt-12">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={bgImage} 
          alt={title} 
          className="w-full h-full object-cover"
        />
        {/* Dark Green Gradient Overlay similar to the provided screenshot */}
        <div className="absolute inset-0 bg-brand-800/80 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center space-y-4 px-6 pt-8">
        <div className="text-white/80 font-medium text-sm flex items-center justify-center gap-3">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span className="text-xs opacity-60">››</span>
          <span className="text-white">{breadcrumb}</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-display font-bold text-white tracking-tight drop-shadow-lg">
          {title}
        </h1>
      </div>
    </section>
  );
}
