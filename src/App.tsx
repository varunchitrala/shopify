import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProductGrid } from "./components/ProductGrid";
import { RealTimeSection } from "./components/RealTimeSection";
import { Lookbook } from "./components/Lookbook";
import { CartProvider } from "./context/CartContext";
import { UserProvider } from "./context/UserContext";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <UserProvider>
      <CartProvider>
        <div className="min-h-screen selection:bg-brand/20 bg-white">
        {/* Progress Bar */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-ink origin-left z-[60]"
          style={{ scaleX }}
        />

        <Header />
        
        <main>
          <Hero />
          
          <ProductGrid />

          <Lookbook />

          <div id="consult" className="bg-surface">
            <RealTimeSection />
          </div>

          <section className="py-32 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 text-center z-10 relative">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-display font-bold text-4xl md:text-7xl mb-12 tracking-tight">
                  Crafted for the <br />
                  <span className="text-gray-400 italic">Discerning Nomad</span>
                </h2>
                <button className="px-12 py-5 bg-ink text-white rounded-[2rem] text-lg font-bold hover:scale-105 transition-all shadow-2xl">
                  Explore the Archive
                </button>
              </motion.div>
            </div>
            
            {/* Decorative scroll detail */}
            <motion.div 
               animate={{ x: [0, -100, 0] }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               className="absolute bottom-10 whitespace-nowrap text-[20rem] font-display font-black text-black/[0.02] select-none"
            >
              PRECISION MATERIALS LUXURY CRAFT
            </motion.div>
          </section>
        </main>

        <footer className="py-12 border-t border-black/5 text-gray-500 text-sm">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-ink rounded mr-2" />
              <span className="font-bold text-ink">STITCH CLOTHING</span>
            </div>
            <div className="flex items-center gap-8 font-mono text-[10px] uppercase tracking-widest">
              <a href="#" className="hover:text-ink transition-colors">Twitter</a>
              <a href="#" className="hover:text-ink transition-colors">Instagram</a>
              <a href="#" className="hover:text-ink transition-colors">Manifesto</a>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-widest">
              © 2026 Stitch. Built for the future.
            </div>
          </div>
        </footer>
      </div>
    </CartProvider>
    </UserProvider>
  );
}

