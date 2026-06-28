'use client';

import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function Cart() {
  const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, subtotal, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      alert('Order Placed Successfully. The Batwing is en route with your items.');
      clearCart();
      setIsCheckingOut(false);
      setIsCartOpen(false);
    }, 2000);
  };

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-[#0a0a0a] border-l border-[#2d2d2d] z-50 flex flex-col shadow-2xl animate-in slide-in-from-right">
        <div className="flex items-center justify-between p-6 border-b border-[#1a1a1a]">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ShoppingBag className="text-[#f2c811]" /> 
            Tactical Arsenal
          </h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="text-[#888888] hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="text-center text-[#888888] mt-10">
              <p>Your arsenal is currently empty.</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="mt-6 text-[#f2c811] hover:underline"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4 border border-[#1a1a1a] p-3 bg-[#141414]">
                <div className="w-20 h-20 bg-black overflow-hidden border border-[#2d2d2d] flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-[#e5e5e5]">{item.name}</h3>
                  <p className="text-[#f2c811] text-sm mt-1">${item.price.toLocaleString()}</p>
                  
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-3 bg-black px-2 py-1 border border-[#2d2d2d]">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="text-[#888888] hover:text-white"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm text-white">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="text-[#888888] hover:text-white"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-xs text-red-500 hover:text-red-400 uppercase tracking-wider"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[#1a1a1a] p-6 bg-[#0a0a0a]">
            <div className="flex justify-between text-[#e5e5e5] mb-4">
              <span className="font-semibold">Subtotal</span>
              <span className="font-bold text-[#f2c811]">${subtotal.toLocaleString()}</span>
            </div>
            <p className="text-[#888888] text-xs mb-6">Shipping and classified taxes calculated at checkout.</p>
            <button 
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="w-full bg-[#f2c811] text-black font-bold py-4 hover:bg-[#d1ab0f] transition-colors disabled:opacity-50 tracking-widest uppercase"
            >
              {isCheckingOut ? 'Authorizing...' : 'Secure Checkout'}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
