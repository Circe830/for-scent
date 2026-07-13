"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 md:px-12 py-5">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl md:text-3xl font-bold tracking-widest text-[#795333]">
          香源<span className="text-black">For Scent</span>
        </Link>

        <div className="hidden md:flex gap-10 items-center text-gray-700">
          <Link href="/" className="hover:text-[#795333] transition">首页</Link>
          <Link href="/scent-map" className="hover:text-[#795333] transition">气味地图</Link>
          <Link href="/diy" className="hover:text-[#795333] transition">DIY香水</Link>
          <Link href="/community" className="hover:text-[#795333] transition">社区</Link>
          <button className="bg-[#795333] text-white px-6 py-2 rounded-full hover:bg-[#5a3825] transition">
            VIP
          </button>
        </div>

        <button className="md:hidden text-[#795333]" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 text-center pb-4">
          <Link href="/" onClick={() => setIsOpen(false)} className="text-gray-700">首页</Link>
          <Link href="/scent-map" onClick={() => setIsOpen(false)} className="text-gray-700">气味地图</Link>
          <Link href="/diy" onClick={() => setIsOpen(false)} className="text-gray-700">DIY香水</Link>
          <Link href="/community" onClick={() => setIsOpen(false)} className="text-gray-700">社区</Link>
          <button className="bg-[#795333] text-white px-6 py-2 rounded-full mx-auto">VIP</button>
        </div>
      )}
    </nav>
  );
}