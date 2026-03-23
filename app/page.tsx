"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion"; 
import Image from "next/image";
import Link from "next/link";
import products from "../data/products.json";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // 1. 現在の月を取得 (1〜12)
  const month = new Date().getMonth() + 1;

  // 2. 季節に応じたキーワードを決定
  let seasonTag = "winter,nature"; // デフォルト
  if (month >= 2 && month <= 5) seasonTag = "spring,landscape";
  else if (month >= 6 && month <= 8) seasonTag = "summer,ocean,clear";
  else if (month >= 9 && month <= 11) seasonTag = "autumn,forest";
  else seasonTag = "winter,snow";

  // 3. 各セクション用のURLを作成
  // メインは風景(landscape)、サブはディテールやテクスチャ(texture)にするとお洒落です
  const mainImageUrl = `https://loremflickr.com/1600/1200/${seasonTag}`;
  const sub1ImageUrl = `https://loremflickr.com/800/800/${seasonTag},minimal?lock=10`;;
//  const sub2ImageUrl = `https://loremflickr.com/800/800/${seasonTag},minimal?lock=2`;
  const sub2ImageUrl = `https://loremflickr.com/800/800/${seasonTag},texture?lock=2`;

  return (
    <main className="bg-[#0a0a0a] text-[#ffffff] selection:bg-[#c5a059] selection:text-black">
      
      {/* --- ナビゲーション・エリア --- */}
      <div 
        className="fixed top-0 left-0 w-full h-16 md:h-24 z-[100]" 
        onMouseEnter={() => setIsMenuOpen(true)}
        onMouseLeave={() => setIsMenuOpen(false)}
      >
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 bg-black/90 backdrop-blur-md border-b border-white/5 flex items-center justify-center gap-6 md:gap-12 text-[9px] md:text-[10px] tracking-[0.2em] md:tracking-[0.4em] uppercase"
            >
              <a href="#" className="hover:text-[#c5a059] transition-colors duration-300">Product</a>
              <a href="#" className="hover:text-[#c5a059] transition-colors duration-300">Collection</a>
              <a href="#" className="hover:text-[#c5a059] transition-colors duration-300">Journal</a>
              <a href="#" className="hover:text-[#c5a059] transition-colors duration-300">Contact</a>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* メニューが閉じている時の目印 */}
        {!isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute top-6 left-1/2 -translate-x-1/2 w-8 h-[1px] bg-white/40"
          />
        )}
      </div>

      {/* --- ヒーローセクション --- */}
      <section className="relative pt-16 md:pt-24 border-b border-white/10">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-12 border-x border-white/10">
          
          {/* 左側：メイン */}
          <div className="md:col-span-8 relative aspect-square md:aspect-[4/3] border-b md:border-b-0 md:border-r border-white/10 overflow-hidden bg-zinc-900">
            <Image 
              src={mainImageUrl} // 変数を反映
              alt="Main Seasonal Visual"
              fill
              className="object-cover transition-opacity duration-1000"
              priority
            />
          </div>

          {/* 右側：サブ */}
          <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 md:grid-rows-2">
            {/* Sub 1 */}
            <div className="relative aspect-square md:aspect-auto border-r md:border-r-0 md:border-b border-white/10 overflow-hidden group">
              <Image 
                src={sub1ImageUrl} // 変数を反映
                //src="https://picsum.photos/id/237/800/800"  // 変数を反映
                alt="New Arrivals"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 md:opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-[8px] md:text-[10px] tracking-widest uppercase">New Arrivals</span>
              </div>
            </div>

            {/* Sub 2 */}
            <div className="relative aspect-square md:aspect-auto overflow-hidden group">
              <Image 
                src={sub2ImageUrl} // 変数を反映
                alt="Collection"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 md:opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-[8px] md:text-[10px] tracking-widest uppercase">Collection</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- コンセプトセクション --- */}
      <section className="py-20 md:py-32 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-center">
            <motion.div 
              className="lg:col-span-7 relative aspect-[4/5] overflow-hidden bg-[#1a1a1a]"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
            <Image 
              // 確実に画像が表示される新しいURL
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200" 
              alt="Concept" 
              fill 
              className="object-cover transition-transform duration-1000 hover:scale-105"
              priority
            />
            </motion.div>

            <motion.div className="lg:col-span-5 space-y-6 md:space-y-8">
              <div className="space-y-4">
                <span className="text-[#c5a059] text-[10px] tracking-[0.4em] uppercase font-bold">Concept</span>
                <h2 className="text-2xl md:text-3xl font-serif leading-tight">
                  静寂のなかにある、<br />
                  <span className="italic text-[#c5a059]">確かな鼓動。</span>
                </h2>
                <p className="text-[#888] text-sm leading-loose font-light max-w-md">
                  伝統と革新が交差する瞬間に生まれる美しさ。
                  私たちが提案するのは、装いではなく、生き方そのものです。
                </p>
              </div>
              <button className="text-[10px] tracking-[0.3em] uppercase border-b border-[#c5a059] pb-2 text-[#c5a059]">
                View Detail
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 商品グリッドセクション */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-12 md:gap-x-8 md:gap-y-20">
          {products.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <Link href={`/product/${product.id}`}>
                <div className="relative aspect-[3/4] overflow-hidden bg-[#1a1a1a]">
                  <Image
                    src={`https://loremflickr.com/800/1066/fabric,minimal?lock=${product.id}`}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  />
                </div>
                
                <div className="mt-6 space-y-1">
                  <p className="text-[9px] tracking-[0.3em] text-[#c5a059] uppercase">{product.category}</p>
                  <h3 className="text-sm md:text-base font-serif tracking-wide">{product.name}</h3>
                  <p className="text-[#666] text-xs font-light">¥{product.price.toLocaleString()}</p>
                  
                  <div className="pt-4 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500">
                    <span className="text-[8px] tracking-widest uppercase border-b border-[#c5a059] pb-1 text-[#c5a059]">
                      View Detail →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

{/* --- Footer --- */}
      <footer className="bg-[#0a0a0a] text-white border-t border-white/10 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            
            {/* ブランドロゴ・ステートメント */}
            <div className="space-y-6">
              <h2 className="text-2xl font-serif tracking-[0.2em] uppercase">Mole</h2>
              <p className="text-[#666] text-xs leading-loose font-light">
                静寂の中に宿る、確かな美しさを。<br />
                私たちは、時代に流されない普遍的な価値を<br />
                提供するライフスタイルブランドです。
              </p>
            </div>

            {/* ショップ情報 */}
            <div className="space-y-4">
              <h3 className="text-[10px] tracking-[0.3em] uppercase text-[#c5a059] font-bold">Flagship Store</h3>
              <p className="text-[#888] text-xs leading-loose font-light">
                〒107-0062<br />
                東京都港区南青山 5-X-X<br />
                Mole Aoyama Building 1F
              </p>
            </div>

            {/* 営業時間 */}
            <div className="space-y-4">
              <h3 className="text-[10px] tracking-[0.3em] uppercase text-[#c5a059] font-bold">Open Hours</h3>
              <p className="text-[#888] text-xs leading-loose font-light">
                Mon - Fri: 12:00 - 20:00<br />
                Sat, Sun & Holiday: 11:00 - 19:00<br />
                Closed: Tuesday
              </p>
            </div>

            {/* お問い合わせ */}
            <div className="space-y-4">
              <h3 className="text-[10px] tracking-[0.3em] uppercase text-[#c5a059] font-bold">Contact</h3>
              <p className="text-[#888] text-xs leading-loose font-light">
                Tel: 03-XXXX-XXXX<br />
                Email: info@mole-example.com
              </p>
            </div>
          </div>

          {/* コピーライト */}
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[9px] tracking-widest text-[#444] uppercase">
              © 2026 MOLE. All Rights Reserved.
            </p>
            <div className="flex gap-8 text-[9px] tracking-widest text-[#444] uppercase">
              <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
              <span className="cursor-pointer hover:text-white transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

    </main>
  );
}