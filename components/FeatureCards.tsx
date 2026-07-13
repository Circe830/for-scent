"use client";

import { motion } from "framer-motion";
import { Map, FlaskConical, Sparkles, Crown } from "lucide-react";
import Link from "next/link";

const data = [
  {
    icon: <Map size={40} />,
    title: "ScentMap 气味地图",
    text: "探索世界城市、人文与自然气味",
    href: "/scent-map",
  },
  {
    icon: <FlaskConical size={40} />,
    title: "AI DIY香水",
    text: "创造属于自己的独特香型",
    href: "/diy",
  },
  {
    icon: <Sparkles size={40} />,
    title: "气味宇宙",
    text: "影视、文学、游戏、品牌气味",
    href: "/community",
  },
  {
    icon: <Crown size={40} />,
    title: "VIP定制",
    text: "收藏级香氛与商业合作",
    href: "/community",
  },
];

export default function FeatureCards() {
  return (
    <section className="py-20 md:py-32 container">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold text-center"
      >
        探索香源生态
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-12 md:mt-20">
        {data.map((item, i) => (
          <Link href={item.href} key={i}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl p-8 shadow-xl cursor-pointer h-full"
            >
              <div className="text-[#795333] mb-6">{item.icon}</div>
              <h3 className="text-xl md:text-2xl font-bold">{item.title}</h3>
              <p className="mt-4 text-gray-500">{item.text}</p>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
}