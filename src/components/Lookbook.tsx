import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const lookbookImages = [
  {
    id: 1,
    title: "Raw Textures",
    tag: "01",
    url: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: 2,
    title: "Urban Silence",
    tag: "02",
    url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: 3,
    title: "Ethereal Form",
    tag: "03",
    url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: 4,
    title: "Tactile Shift",
    tag: "04",
    url: "https://images.unsplash.com/photo-1475184447567-47b538358a4c?auto=format&fit=crop&q=80&w=1200",
  },
];

export const Lookbook = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-ink">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-12 px-12">
          <div className="flex-shrink-0 w-[50vw] flex flex-col justify-center">
            <h2 className="font-display font-black text-7xl md:text-9xl text-white tracking-tighter leading-[0.8] mb-8">
              SEASON <br />
              <span className="text-brand">ARCHIVE</span>
            </h2>
            <p className="text-gray-400 max-w-sm text-lg font-medium">
              A cinematic exploration of light and textile. 
              Scroll to reveal the 2026 collection palette.
            </p>
          </div>
          
          {lookbookImages.map((image) => (
            <div
              key={image.id}
              className="group relative h-[70vh] w-[45vw] flex-shrink-0 overflow-hidden rounded-[2.5rem]"
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-12">
                <span className="text-brand font-mono font-bold mb-2">{image.tag}</span>
                <h3 className="text-white font-display font-bold text-4xl">{image.title}</h3>
              </div>
            </div>
          ))}
          
          <div className="flex-shrink-0 w-[50vw] flex items-center justify-center">
             <div className="text-center">
               <h4 className="text-white font-display font-bold text-3xl mb-4">The Journey Continues</h4>
               <button className="px-8 py-4 bg-white text-ink rounded-full font-bold hover:scale-105 transition-transform">
                 Shop All Collection
               </button>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
