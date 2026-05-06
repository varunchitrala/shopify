import { motion } from "motion/react";
import { ShoppingCart, User, Wallet } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";
import { useState } from "react";
import { CartModal } from "./CartModal";

export const Header = () => {
  const { totalItems } = useCart();
  const { credits, user, login, logout } = useUser();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 inset-x-0 z-50 bg-white/60 backdrop-blur-xl border-b border-black/5"
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-5 h-8 bg-ink rounded-sm -rotate-6" />
            <span className="font-display font-black text-2xl tracking-tighter uppercase text-ink">STITCH</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-10 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
            <a href="#products" className="hover:text-ink transition-colors">Archive</a>
            <a href="#collections" className="hover:text-ink transition-colors">Season</a>
            <a href="#consult" className="hover:text-ink transition-colors">Consult</a>
            <a href="#manifesto" className="hover:text-ink transition-colors">Manifesto</a>
          </nav>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-full border border-black/5 group cursor-help transition-colors hover:bg-gray-100" title="Store Credits">
              <Wallet className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-[10px] font-mono font-bold text-ink">${credits.toFixed(2)}</span>
            </div>

            {user ? (
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => logout()}
                  className="hidden sm:block text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-ink transition-colors"
                >
                  Log Out
                </button>
                <div className="w-8 h-8 rounded-full bg-gray-100 overflow-hidden border border-black/5">
                   <img src={user.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${user.displayName}`} alt="User" />
                </div>
              </div>
            ) : (
              <button 
                onClick={() => login()}
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-ink hover:gap-3 transition-all"
              >
                Sign In <User className="w-4 h-4" />
              </button>
            )}

            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative group text-ink hover:scale-110 transition-transform"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-4 h-4 bg-ink text-white text-[9px] font-black rounded-full flex items-center justify-center"
                >
                  {totalItems}
                </motion.span>
              )}
            </button>
          </div>
        </div>
      </motion.header>
      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};
