import { motion } from "motion/react";
import { ShoppingBag, Eye } from "lucide-react";
import { useCart } from "../context/CartContext";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

const products: Product[] = [
  {
    id: "1",
    name: "Aether Oversized Tee",
    price: 85,
    category: "Basics",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "2",
    name: "Nomad Technical Pant",
    price: 240,
    category: "Outerwear",
    image: "https://images.unsplash.com/photo-1624371414361-e6e0ea5843a2?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "3",
    name: "Drift Mesh Hoodie",
    price: 180,
    category: "Athleisure",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "4",
    name: "Summit Merino Beanie",
    price: 65,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1576871333020-23caeb8e3094?auto=format&fit=crop&q=80&w=800",
  },
];

export const ProductGrid = () => {
  const { addToCart } = useCart();

  return (
    <section id="products" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-4">
              Our Elements
            </h2>
            <p className="text-gray-500 max-w-lg">
              Each piece is a study in material science and human ergonomics. 
              Built to last, designed to evolve.
            </p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-brand hover:gap-3 transition-all">
            View All Collection <ShoppingBag className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden bg-gray-100 mb-6">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button 
                    onClick={() => addToCart(product)}
                    className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-ink hover:scale-110 transition-transform active:scale-95"
                  >
                    <ShoppingBag className="w-5 h-5" />
                  </button>
                  <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-ink hover:scale-110 transition-transform">
                    <Eye className="w-5 h-5" />
                  </button>
                </div>
                <div className="absolute top-6 left-6">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur text-[10px] font-bold uppercase tracking-widest rounded-full">
                    {product.category}
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-display font-bold text-xl mb-1">{product.name}</h3>
                  <p className="text-gray-400 text-sm">Sustainable Cotton</p>
                </div>
                <span className="font-display font-bold text-lg">${product.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
