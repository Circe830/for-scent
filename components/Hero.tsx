"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full bg-[#d9b77b] blur-[150px]"
      />

      <div className="relative text-center max-w-5xl px-6 md:px-10">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-bold leading-tight"
        >
          让气味
          <br />
          成为连接世界的新语言
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-6 md:mt-8 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto"
        >
          香源通过数字地图、AI生成与文化数据库，打造全球气味生态。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-10 md:mt-12 flex flex-col sm:flex-row justify-center gap-4 md:gap-6"
        >
          <Link href="/scent-map">
            <button className="bg-[#795333] text-white px-8 md:px-10 py-4 rounded-full flex gap-3 items-center justify-center hover:bg-[#5a3825] transition">
              探索气味宇宙
              <ArrowRight size={20} />
            </button>
          </Link>
          <Link href="/diy">
            <button className="border border-[#795333] text-[#795333] px-8 md:px-10 py-4 rounded-full hover:bg-[#795333] hover:text-white transition">
              创造我的香
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}