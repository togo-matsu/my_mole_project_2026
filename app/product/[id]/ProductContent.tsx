"use client";
import { useState } from "react"; // 追加
import { motion, AnimatePresence } from "framer-motion"; // AnimatePresence追加
import Link from "next/link";
import Image from "next/image";
import products from "../../../data/products.json";

export default function ProductContent({ id }: { id: string }) {
  // カート追加状態を管理
  const [isAdded, setIsAdded] = useState(false);

  // IDが一致する商品を探す
  const product = products.find((p) => p.id === id);

  // もし商品が見つからない場合の表示
  if (!product) return <div className="text-white pt-32 px-6">Product not found.</div>;

  // 追加ボタンを押した時の処理
  const handleAddToCart = () => {
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 3000); // 3秒後に通知を消す
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white pt-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* --- 戻るボタン (hoverで矢印が動くアニメーションを追加) --- */}
        <Link href="/" className="group inline-flex items-center text-[10px] tracking-widest uppercase opacity-50 hover:opacity-100 transition-opacity">
          <motion.span 
            className="mr-2"
            whileHover={{ x: -4 }} // ホバー時に左へ動く
            transition={{ type: "spring", stiffness: 300 }}
          >
            ←
          </motion.span>
          Back to Collection
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative aspect-[3/4] bg-[#1a1a1a]"
          >
            <Image 
              src={`https://loremflickr.com/800/1066/fabric,minimal?lock=${product.id}`}
              alt={product.name}
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-2">
              <p className="text-[10px] tracking-[0.4em] text-[#c5a059] uppercase">{product.category}</p>
              <h1 className="text-3xl font-serif">{product.name}</h1>
              <p className="text-xl font-light">¥{ product.price.toLocaleString() }</p>
            </div>
            
            <p className="text-[#888] leading-relaxed font-light text-sm md:text-base">
              {product.description}
            </p>

            {/* --- 購入ボタン (onClickを追加) --- */}
            <button 
              onClick={handleAddToCart}
              className="w-full py-4 bg-[#c5a059] text-black text-[10px] tracking-[0.3em] uppercase font-bold hover:bg-white transition-colors duration-500"
            >
              Add to Cart
            </button>
          </motion.div>
        </div>
      </div>

      {/* --- カート追加通知 (Toast) --- */}
      <AnimatePresence>
        {isAdded && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 bg-[#c5a059] text-black px-10 py-3 rounded-full shadow-2xl shadow-black/50"
          >
            <p className="text-[10px] tracking-[0.2em] font-bold uppercase">Added to Cart</p>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}