import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { categories, products } from './data/products';

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      <div className="relative h-[80vh] bg-black border-b border-[#2d2d2d] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?q=80&w=2070&auto=format&fit=crop')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
        
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter uppercase max-w-3xl leading-tight">
            Own the <span className="text-[#f2c811]">Night.</span>
          </h1>
          <p className="mt-6 text-xl text-[#888888] max-w-xl">
            WayneTech Industries releases its classified arsenal to the public. Gear up with military-grade tactical equipment.
          </p>
          <div className="mt-10">
            <Link 
              href="/shop" 
              className="inline-flex items-center gap-2 bg-[#f2c811] text-black px-8 py-4 font-bold uppercase tracking-widest hover:bg-[#d1ab0f] transition-colors"
            >
              Explore Arsenal <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-white uppercase tracking-wider mb-10 flex items-center gap-4">
          <span className="w-12 h-1 bg-[#f2c811]"></span>
          Classified Divisions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link key={category.id} href={`/shop?category=${category.id}`} className="group relative h-96 overflow-hidden border border-[#2d2d2d] bg-[#141414]">
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-50 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-70 mix-blend-luminosity"
                style={{ backgroundImage: `url(${category.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <h3 className="text-2xl font-bold text-white uppercase tracking-wider group-hover:text-[#f2c811] transition-colors">
                  {category.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-[#141414] border-t border-b border-[#2d2d2d] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-3xl font-bold text-white uppercase tracking-wider flex items-center gap-4">
              <span className="w-12 h-1 bg-[#f2c811]"></span>
              New Arrivals
            </h2>
            <Link href="/shop" className="text-[#f2c811] hover:text-white uppercase text-sm tracking-widest font-bold">
              View All
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`} className="group bg-[#0a0a0a] border border-[#2d2d2d] hover:border-[#f2c811] transition-colors">
                <div className="aspect-[4/5] overflow-hidden relative">
                  <div className="absolute inset-0 bg-cover bg-center opacity-80 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-500" style={{ backgroundImage: `url(${product.image})` }} />
                </div>
                <div className="p-6">
                  <p className="text-[#888888] text-xs uppercase tracking-widest mb-2">{product.category.replace('-', ' ')}</p>
                  <h3 className="text-lg font-bold text-white truncate">{product.name}</h3>
                  <p className="text-[#f2c811] mt-2 font-mono">${product.price.toLocaleString()}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
