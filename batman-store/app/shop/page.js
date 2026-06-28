import Link from 'next/link';
import { products } from '../data/products';
import { Filter, ChevronDown } from 'lucide-react';

export default function Shop() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      <div className="mb-12 border-b border-[#2d2d2d] pb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tighter">
          Arsenal <span className="text-[#f2c811]">Catalog</span>
        </h1>
        <p className="mt-4 text-[#888888] max-w-2xl">
          Browse the complete collection of WayneTech tactical gear. Security clearance Level 5 required for actual purchase.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-10">
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="flex items-center gap-2 text-white font-bold uppercase tracking-widest mb-6">
            <Filter size={20} className="text-[#f2c811]" /> Filters
          </div>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-semibold text-[#888888] uppercase mb-4">Category</h3>
              <ul className="space-y-3">
                {['All Gear', 'Tactical Suits', 'Gadgets & Tech', 'Vehicles'].map(cat => (
                  <li key={cat}>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="form-checkbox bg-[#141414] border-[#2d2d2d] text-[#f2c811] focus:ring-[#f2c811] rounded-sm" />
                      <span className="text-[#e5e5e5] group-hover:text-white">{cat}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#888888] uppercase mb-4">Price Range</h3>
              <ul className="space-y-3">
                {['Under $1,000', '$1,000 - $10,000', 'Over $10,000'].map(range => (
                  <li key={range}>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input type="radio" name="price" className="form-radio bg-[#141414] border-[#2d2d2d] text-[#f2c811] focus:ring-[#f2c811]" />
                      <span className="text-[#e5e5e5] group-hover:text-white">{range}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex-1">
          <div className="flex justify-between items-center mb-8 bg-[#141414] p-4 border border-[#2d2d2d]">
            <span className="text-[#888888] text-sm">Showing {products.length} classified items</span>
            <button className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-widest">
              Sort By <ChevronDown size={16} className="text-[#f2c811]" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`} className="group bg-[#0a0a0a] border border-[#2d2d2d] hover:border-[#f2c811] transition-colors flex flex-col h-full">
                <div className="aspect-square overflow-hidden relative border-b border-[#2d2d2d]">
                  <div className="absolute inset-0 bg-cover bg-center opacity-70 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-500 group-hover:scale-105" style={{ backgroundImage: `url(${product.image})` }} />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <p className="text-[#888888] text-xs uppercase tracking-widest mb-2">{product.category.replace('-', ' ')}</p>
                  <h3 className="text-lg font-bold text-white mb-4 line-clamp-2">{product.name}</h3>
                  <div className="mt-auto flex justify-between items-end">
                    <p className="text-[#f2c811] font-mono text-xl">${product.price.toLocaleString()}</p>
                    <span className="bg-[#141414] border border-[#2d2d2d] px-3 py-1 text-xs text-[#888888] group-hover:border-[#f2c811] transition-colors">
                      View Spec
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
