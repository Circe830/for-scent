"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FlaskConical, Sparkles, Heart, CloudRain, Sun, Moon, Wind } from "lucide-react";

const personalities = [
  { id: "gentle", label: "温柔", icon: <Heart size={18} /> },
  { id: "oriental", label: "东方", icon: <Sun size={18} /> },
  { id: "cool", label: "清冷", icon: <Moon size={18} /> },
  { id: "warm", label: "温暖", icon: <Wind size={18} /> },
  { id: "mysterious", label: "神秘", icon: <Sparkles size={18} /> },
];

const scenes = [
  { id: "jiangnan", label: "江南", icon: <CloudRain size={18} /> },
  { id: "rainy", label: "雨天", icon: <CloudRain size={18} /> },
  { id: "forest", label: "森林", icon: <Wind size={18} /> },
  { id: "ocean", label: "海洋", icon: <Wind size={18} /> },
  { id: "city", label: "都市", icon: <Sun size={18} /> },
  { id: "desert", label: "沙漠", icon: <Sun size={18} /> },
];

const perfumeNames = [
  "《江南晨雾》",
  "《雨夜姑苏》",
  "《竹林清风》",
  "《月下白檀》",
  "《云端茶香》",
  "《琥珀时光》",
  "《丝绒玫瑰》",
  "《冰川雪松》",
];

const notes = [
  ["白茶", "柑橘", "佛手柑"],
  ["檀木", "茉莉", "玫瑰"],
  ["麝香", "琥珀", "香草"],
  ["竹子", "莲花", "绿茶"],
  ["雪松", "广藿香", "皮革"],
  ["橙花", "依兰", "晚香玉"],
];

export default function DIYStudio() {
  const [selectedPersonality, setSelectedPersonality] = useState<string[]>([]);
  const [selectedScene, setSelectedScene] = useState<string[]>([]);
  const [generated, setGenerated] = useState<{
    name: string;
    top: string;
    middle: string;
    base: string;
  } | null>(null);

  const toggleSelection = (id: string, type: "personality" | "scene") => {
    if (type === "personality") {
      setSelectedPersonality((prev) =>
        prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
      );
    } else {
      setSelectedScene((prev) =>
        prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
      );
    }
    setGenerated(null);
  };

  const handleGenerate = () => {
    if (selectedPersonality.length === 0 && selectedScene.length === 0) return;

    const randomName = perfumeNames[Math.floor(Math.random() * perfumeNames.length)];
    const randomNotes = notes[Math.floor(Math.random() * notes.length)];

    setGenerated({
      name: randomName,
      top: randomNotes[0],
      middle: randomNotes[1],
      base: randomNotes[2],
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 md:px-8">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">DIY 你的专属香水</h1>
          <p className="text-gray-600 text-lg">选择你的性格与场景，AI 为你调配独特香型</p>
        </motion.div>

        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl">
          <div className="mb-10">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Heart size={20} className="text-[#795333]" />
              选择你的性格
            </h2>
            <div className="flex flex-wrap gap-3">
              {personalities.map((p) => (
                <button
                  key={p.id}
                  onClick={() => toggleSelection(p.id, "personality")}
                  className={`flex items-center gap-2 px-5 py-3 rounded-full transition ${
                    selectedPersonality.includes(p.id)
                      ? "bg-[#795333] text-white"
                      : "bg-[#faf7f1] text-gray-700 hover:bg-[#ebe4d6]"
                  }`}
                >
                  {p.icon}
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-10">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <CloudRain size={20} className="text-[#795333]" />
              选择你的场景
            </h2>
            <div className="flex flex-wrap gap-3">
              {scenes.map((s) => (
                <button
                  key={s.id}
                  onClick={() => toggleSelection(s.id, "scene")}
                  className={`flex items-center gap-2 px-5 py-3 rounded-full transition ${
                    selectedScene.includes(s.id)
                      ? "bg-[#795333] text-white"
                      : "bg-[#faf7f1] text-gray-700 hover:bg-[#ebe4d6]"
                  }`}
                >
                  {s.icon}
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={selectedPersonality.length === 0 && selectedScene.length === 0}
            className={`w-full py-4 rounded-full text-lg font-bold flex items-center justify-center gap-3 transition ${
              selectedPersonality.length > 0 || selectedScene.length > 0
                ? "bg-[#c8a36a] text-white hover:bg-[#b8925a]"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            <FlaskConical size={22} />
            AI 生成我的香水
          </button>
        </div>

        <AnimatePresence>
          {generated && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-8 bg-white rounded-3xl p-8 md:p-10 shadow-xl border-2 border-[#c8a36a]"
            >
              <div className="text-center mb-8">
                <Sparkles size={32} className="text-[#c8a36a] mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-[#795333]">{generated.name}</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#faf7f1] rounded-2xl p-6 text-center">
                  <div className="text-[#c8a36a] font-bold mb-2">前调</div>
                  <div className="text-xl font-bold text-[#795333]">{generated.top}</div>
                  <div className="text-sm text-gray-500 mt-2">清新开场</div>
                </div>
                <div className="bg-[#faf7f1] rounded-2xl p-6 text-center">
                  <div className="text-[#c8a36a] font-bold mb-2">中调</div>
                  <div className="text-xl font-bold text-[#795333]">{generated.middle}</div>
                  <div className="text-sm text-gray-500 mt-2">核心香韵</div>
                </div>
                <div className="bg-[#faf7f1] rounded-2xl p-6 text-center">
                  <div className="text-[#c8a36a] font-bold mb-2">后调</div>
                  <div className="text-xl font-bold text-[#795333]">{generated.base}</div>
                  <div className="text-sm text-gray-500 mt-2">持久留香</div>
                </div>
              </div>

              <div className="mt-8 flex justify-center gap-4">
                <button className="bg-[#795333] text-white px-8 py-3 rounded-full hover:bg-[#5a3825] transition">
                  保存配方
                </button>
                <button className="border border-[#795333] text-[#795333] px-8 py-3 rounded-full hover:bg-[#795333] hover:text-white transition">
                  分享社区
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}