import { motion, AnimatePresence } from "motion/react";
import { X, Trash2, CreditCard, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartModal = ({ isOpen, onClose }: CartModalProps) => {
  const { cart, removeFromCart, totalPrice } = useCart();
  const { credits, useCredits } = useUser();

  const handleCheckout = () => {
    if (useCredits(totalPrice)) {
      alert("Order placed successfully using Store Credits!");
      onClose();
    } else {
      alert("Insufficient credits. Please Top up.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl flex flex-col"
          >
            <div className="p-8 border-b border-black/5 flex items-center justify-between">
              <h2 className="font-display font-bold text-2xl tracking-tighter">YOUR BAG</h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400">
                  <ShoppingBag className="w-12 h-12 mb-4 opacity-20" />
                  <p className="font-mono text-[10px] uppercase tracking-widest">Bag is empty</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-20 h-24 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-sm mb-1">{item.name}</h4>
                      <p className="text-gray-400 text-xs mb-2">{item.category}</p>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold">${item.price} × {item.quantity}</span>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-300 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-8 border-t border-black/5 bg-gray-50/50">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-400 font-mono text-[10px] uppercase tracking-widest">Total</span>
                <span className="font-display font-bold text-xl">${totalPrice.toFixed(2)}</span>
              </div>
              
              <div className="flex items-center justify-between mb-8 p-4 bg-white rounded-2xl border border-black/5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-4 h-4 text-gray-400" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-gray-400">Store Credit</p>
                    <p className="text-xs font-bold font-mono">${credits.toFixed(2)}</p>
                  </div>
                </div>
                <button className="text-[9px] font-black uppercase text-brand hover:underline">Top Up</button>
              </div>

              <button 
                onClick={handleCheckout}
                disabled={cart.length === 0}
                className="w-full py-4 bg-ink text-white rounded-2xl font-bold text-sm hover:bg-black transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-black/10"
              >
                Checkout Now
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
