import { motion } from "motion/react";
import { useEffect, useState, useRef } from "react";
import { MessageSquare, Send, User as UserIcon } from "lucide-react";
import { 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  onSnapshot, 
  serverTimestamp,
  type DocumentData
} from "firebase/firestore";
import { db, auth, handleFirestoreError, OperationType } from "../lib/firebase";
import { useUser } from "../context/UserContext";

interface Message {
  id: string;
  text: string;
  user: string;
  userId: string;
  createdAt: any;
}

export const RealTimeSection = () => {
  const { login } = useUser();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = query(collection(db, "chats"), orderBy("createdAt", "asc"));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs: Message[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Message));
      setMessages(msgs);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, "chats");
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    try {
      const user = auth.currentUser;
      await addDoc(collection(db, "chats"), {
        text: input,
        user: user?.displayName || "Anonymous",
        userId: user?.uid || "anon",
        createdAt: serverTimestamp(),
      });
      setInput("");
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, "chats");
    }
  };

  return (
    <section id="real-time" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display font-bold text-4xl md:text-5xl mb-6 tracking-tight">
                Live Stylist <br />
                <span className="text-brand">Consultation.</span>
              </h2>
              <p className="text-xl text-gray-500 mb-8 leading-relaxed">
                Need help finding the perfect fit? Chat with our digital stylists 
                in real-time for personalized garment recommendations.
              </p>
              
              <ul className="space-y-4">
                {["Instant Sizing AI", "Live material walkthroughs", "Outfit coordination", "Real-time inventory checks"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-600 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <div className="flex-1 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-surface p-6 md:p-8 rounded-[2.5rem] border border-black/5 relative overflow-hidden"
            >
              <div className="bg-white rounded-3xl p-6 shadow-xl shadow-black/5 min-h-[400px] flex flex-col">
                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-sm font-bold text-gray-400">LIVE SESSION</span>
                </div>

                <div 
                  ref={scrollRef}
                  className="flex-1 space-y-4 mb-6 overflow-y-auto pr-2 scrollbar-hide"
                >
                  {messages.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-gray-300">
                      <MessageSquare className="w-12 h-12 mb-2 opacity-20" />
                      <p className="text-sm">Start a conversation with a stylist</p>
                    </div>
                  )}
                  {messages.map((msg) => {
                    const isMe = msg.userId === auth.currentUser?.uid || (msg.user === "Anonymous" && !auth.currentUser);
                    return (
                      <motion.div 
                        key={msg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
                      >
                        <span className="text-[10px] font-bold text-gray-400 mb-1 px-1">
                          {msg.user}
                        </span>
                        <div className={`px-4 py-2 rounded-2xl text-sm max-w-[80%] ${isMe ? "bg-ink text-white" : "bg-gray-100 text-gray-900"}`}>
                          {msg.text}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="relative">
                  {auth.currentUser ? (
                    <>
                      <input 
                        type="text" 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type a message..."
                        className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-brand/50 transition-all outline-none"
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                      />
                      <button 
                        onClick={handleSend}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-brand text-white rounded-xl flex items-center justify-center hover:bg-brand/90 transition-all"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <div className="w-full bg-gray-50 border border-black/5 rounded-2xl py-4 px-6 flex items-center justify-between">
                      <p className="text-xs font-mono uppercase tracking-widest text-gray-400">Sign in to chat with a stylist</p>
                      <button 
                        onClick={() => login()}
                        className="text-[10px] font-black uppercase tracking-widest text-ink hover:underline"
                      >
                        Sign In
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-full -mr-16 -mt-16 blur-2xl" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
