import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";

export const Hero = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
      <motion.div 
        style={{ y, opacity }}
        className="relative z-10 text-center max-w-4xl px-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-block mb-6 px-4 py-1.5 bg-brand/10 text-brand rounded-full text-sm font-medium tracking-tight"
        >
          Summer Collection 2026
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold text-6xl md:text-8xl tracking-tight mb-8"
        >
          Style Re-stitched. <br />
          <span className="text-gray-400">Minimal by Design.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Discover curated garments that blend architectural precision with 
          unmatched comfort. High-performance fabrics for the modern nomad.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="w-full sm:w-auto px-8 py-4 bg-brand text-white rounded-2xl font-semibold hover:bg-brand/90 transition-all flex items-center justify-center gap-2 group">
            Get Started
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-gray-100 text-gray-900 rounded-2xl font-semibold hover:bg-gray-200 transition-all">
            View Source
          </button>
        </motion.div>
      </motion.div>

      {/* Background Decorative Elements */}
      <div className="absolute top-0 inset-x-0 h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] aspect-square bg-brand/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-[20%] -right-[5%] w-[30%] aspect-square bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-700" />
      </div>
    </section>
  );
};
