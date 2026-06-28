'use client';

import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000); // Reset after 5s
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#050505] border-t border-[#1a1a1a] py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <span className="text-xl font-bold tracking-widest uppercase text-[#e5e5e5]">Wayne<span className="text-[#f2c811]">Tech</span></span>
            <p className="mt-4 text-sm text-[#888888]">
              Equipping the modern vigilante with state-of-the-art tactical gear and experimental vehicles.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-[#e5e5e5] uppercase mb-4">Categories</h3>
            <ul className="space-y-2 text-sm text-[#888888]">
              <li><a href="/shop?category=tactical-suits" className="hover:text-[#f2c811]">Tactical Suits</a></li>
              <li><a href="/shop?category=gadgets" className="hover:text-[#f2c811]">Gadgets & Tech</a></li>
              <li><a href="/shop?category=vehicles" className="hover:text-[#f2c811]">Vehicles</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-[#e5e5e5] uppercase mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-[#888888]">
              <li><a href="#" className="hover:text-[#f2c811]">Wayne Enterprises</a></li>
              <li><a href="#" className="hover:text-[#f2c811]">Secure Shipping</a></li>
              <li><a href="#" className="hover:text-[#f2c811]">Encrypted Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-[#e5e5e5] uppercase mb-4">Newsletter</h3>
            <p className="text-sm text-[#888888] mb-4">Subscribe for classified product drops.</p>
            {subscribed ? (
              <div className="bg-[#141414] border border-[#f2c811] text-[#f2c811] px-4 py-2 text-sm font-bold tracking-wider">
                ACCESS GRANTED. WELCOME TO THE SHADOWS.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter secure email" 
                  className="bg-[#141414] border border-[#2d2d2d] text-white px-4 py-2 w-full focus:outline-none focus:border-[#f2c811]" 
                  required
                />
                <button type="submit" className="bg-[#f2c811] text-black px-4 py-2 font-bold hover:bg-[#d1ab0f]">JOIN</button>
              </form>
            )}
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-[#1a1a1a] text-center text-sm text-[#888888]">
          &copy; {new Date().getFullYear()} WayneTech Industries. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
