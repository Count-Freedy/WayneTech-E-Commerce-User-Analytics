'use client';

import { use, useState } from 'react';
import { notFound } from 'next/navigation';
import { products } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { ShieldAlert, Fingerprint, ChevronRight, Star, Plus, Minus } from 'lucide-react';
import Link from 'next/link';

export default function ProductDetail({ params }) {
  const unwrappedParams = use(params);
  const { id } = unwrappedParams;
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      <nav className="flex items-center gap-2 text-sm text-[#888888] font-mono mb-10">
        <Link href="/" className="hover:text-white">HQ</Link>
        <ChevronRight size={14} />
        <Link href="/shop" className="hover:text-white">Arsenal</Link>
        <ChevronRight size={14} />
        <span className="text-[#f2c811] uppercase">{product.category.replace('-', ' ')}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="relative aspect-square bg-[#0a0a0a] border border-[#2d2d2d] group overflow-hidden">
          <div className="absolute inset-4 border border-[#1a1a1a] z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-cover bg-center opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700 hover:scale-105 cursor-crosshair" style={{ backgroundImage: `url(${product.image})` }} />
          
          <div className="absolute top-6 right-6 z-20 flex gap-2">
            <span className="bg-[#141414]/90 backdrop-blur border border-[#2d2d2d] text-[#f2c811] text-xs font-bold px-3 py-1 uppercase tracking-widest flex items-center gap-2">
              <ShieldAlert size={14} /> Classified
            </span>
          </div>
        </div>

        <div className="flex flex-col">
          <p className="text-[#888888] text-sm uppercase tracking-widest font-bold mb-4 flex items-center gap-2">
            <Fingerprint size={16} className="text-[#f2c811]" /> 
            Item ID: {product.id.split('-')[0].toUpperCase()}-{Math.floor(Math.random() * 900) + 100}
          </p>
          
          <h1 className="text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tighter mb-4">
            {product.name}
          </h1>

          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-[#2d2d2d]">
            <div className="flex text-[#f2c811]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
              ))}
            </div>
            <span className="text-[#e5e5e5] font-bold">{product.rating}</span>
            <span className="text-[#888888] text-sm">({product.reviews} field reviews)</span>
          </div>

          <p className="text-3xl font-mono text-[#f2c811] mb-8">
            ${product.price.toLocaleString()}
          </p>

          <p className="text-[#888888] text-lg mb-10 leading-relaxed border-l-2 border-[#2d2d2d] pl-6">
            {product.description}
          </p>

          <div className="mt-auto space-y-6">
            <div className="flex items-center gap-6">
              <span className="text-white font-bold uppercase tracking-widest text-sm">Quantity</span>
              <div className="flex items-center bg-[#0a0a0a] border border-[#2d2d2d]">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 text-[#888888] hover:text-white transition-colors"
                >
                  <Minus size={18} />
                </button>
                <span className="w-12 text-center text-white font-bold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 text-[#888888] hover:text-white transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

            <button 
              onClick={handleAddToCart}
              className="w-full bg-[#f2c811] text-black font-extrabold uppercase tracking-widest py-5 hover:bg-[#d1ab0f] transition-all transform hover:scale-[1.01] active:scale-100 flex justify-center items-center gap-3"
            >
              Requisition Item <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArrowRight({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14"></path>
      <path d="m12 5 7 7-7 7"></path>
    </svg>
  );
}
