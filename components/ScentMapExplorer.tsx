"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, MapPin, TreePine, Leaf, Droplets, Wind, Sparkles } from "lucide-react";

interface LocationData {
  name: string;
  type: string;
  scentTags: { label: string; icon: React.ReactNode }[];
  materials: string[];
  description: string;
  children?: Record<string, LocationData>;
}

const scentData: Record<string, LocationData> = {
  world: {
    name: "世界",
    type: "continent",
    scentTags: [],
    materials: [],
    description: "探索全球气味文化",
    children: {
      china: {
        name: "中国",
        type: "country",
        scentTags: [],
        materials: [],
        description: "千年香道文化的发源地",
        children: {
          jiangsu: {
            name: "江苏",
            type: "province",
            scentTags: [],
            materials: [],
            description: "江南水乡的温婉气息",
            children: {
              suzhou: {
                name: "苏州",
                type: "city",
                scentTags: [],
                materials: [],
                description: "园林之城，香韵悠长",
                children: {
                  huqiu: {
                    name: "虎丘",
                    type: "spot",
                    scentTags: [
                      { label: "水生木质", icon: <Droplets size={16} /> },
                      { label: "白云茶香", icon: <Leaf size={16} /> },
                      { label: "檀木", icon: <TreePine size={16} /> },
                    ],
                    materials: ["檀香", "绿叶", "开司米酮", "白茶", "麝香"],
                    description: "虎丘塔下，千年古刹，水生木质调与江南茶韵交织",
                  },
                  humble_admin_garden: {
                    name: "拙政园",
                    type: "spot",
                    scentTags: [
                      { label: "花香绿意", icon: <Sparkles size={16} /> },
                      { label: "雨后青苔", icon: <Droplets size={16} /> },
                    ],
                    materials: ["茉莉", "青苔", "竹子", "莲花"],
                    description: "中国四大名园之一，雨后园林的清新绿意",
                  },
                },
              },
              nanjing: {
                name: "南京",
                type: "city",
                scentTags: [],
                materials: [],
                description: "六朝古都，历史沉香",
                children: {
                  confucius_temple: {
                    name: "夫子庙",
                    type: "spot",
                    scentTags: [
                      { label: "书香墨韵", icon: <Wind size={16} /> },
                      { label: "秦淮烟雨", icon: <Droplets size={16} /> },
                    ],
                    materials: ["墨香", "檀香", "桂花", "雨前龙井"],
                    description: "秦淮河畔，千年文脉，书香与烟雨交融",
                  },
                },
              },
            },
          },
          yunnan: {
            name: "云南",
            type: "province",
            scentTags: [],
            materials: [],
            description: "彩云之南，香料王国",
            children: {
              xishuangbanna: {
                name: "西双版纳",
                type: "city",
                scentTags: [],
                materials: [],
                description: "热带雨林，香料宝库",
                children: {
                  rainforest: {
                    name: "热带雨林",
                    type: "spot",
                    scentTags: [
                      { label: "热带果香", icon: <Sparkles size={16} /> },
                      { label: "雨林湿润", icon: <Droplets size={16} /> },
                    ],
                    materials: ["依兰", "香草", "广藿香", "热带水果"],
                    description: "原始雨林的浓郁热带气息",
                  },
                },
              },
            },
          },
        },
      },
      france: {
        name: "法国",
        type: "country",
        scentTags: [],
        materials: [],
        description: "现代香水的摇篮",
        children: {
          provence: {
            name: "普罗旺斯",
            type: "province",
            scentTags: [],
            materials: [],
            description: "薰衣草的故乡",
            children: {
              lavender_fields: {
                name: "薰衣草花田",
                type: "spot",
                scentTags: [
                  { label: "花香草本", icon: <Sparkles size={16} /> },
                  { label: "阳光干燥", icon: <Wind size={16} /> },
                ],
                materials: ["薰衣草", "迷迭香", "百里香", "柑橘"],
                description: "紫色花海，普罗旺斯的灵魂香气",
              },
            },
          },
        },
      },
    },
  },
};

export default function ScentMapExplorer() {
  const [path, setPath] = useState<string[]>(["world"]);
  const [generatedPerfume, setGeneratedPerfume] = useState<string | null>(null);

  const currentData = path.reduce((acc: LocationData, key: string) => {
    if (acc.children && acc.children[key]) {
      return acc.children[key];
    }
    return acc;
  }, scentData.world);

  const handleNavigate = (key: string) => {
    setPath([...path, key]);
    setGeneratedPerfume(null);
  };

  const isLeaf = !currentData.children || Object.keys(currentData.children).length === 0;

  const handleGeneratePerfume = () => {
    const perfumes = [
      "《江南晨雾》",
      "《虎丘夜雨》",
      "《云岩禅香》",
      "《姑苏春晓》",
      "《塔影沉香》",
    ];
    setGeneratedPerfume(perfumes[Math.floor(Math.random() * perfumes.length)]);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 md:px-8">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">ScentMap 气味地图</h1>
          <p className="text-gray-600">点击探索世界各地的气味文化</p>
        </motion.div>

        <div className="flex items-center gap-2 mb-8 flex-wrap">
          {path.map((key, index) => {
            const node = path.slice(0, index + 1).reduce((acc: LocationData, k: string) => {
              if (acc.children && acc.children[k]) return acc.children[k];
              return acc;
            }, scentData.world);

            return (
              <div key={key} className="flex items-center gap-2">
                {index > 0 && <ChevronRight size={16} className="text-gray-400" />}
                <button
                  onClick={() => setPath(path.slice(0, index + 1))}
                  className={`px-3 py-1 rounded-full text-sm ${
                    index === path.length - 1
                      ? "bg-[#795333] text-white"
                      : "bg-white text-gray-600 hover:bg-gray-100"
                  } transition`}
                >
                  {node.name}
                </button>
              </div>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={path.join("-")}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
          >
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl mb-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-[#795333] text-white p-3 rounded-2xl">
                  <MapPin size={28} />
                </div>
                <div>
                  <h2 className="text-3xl font-bold mb-2">{currentData.name}</h2>
                  <p className="text-gray-600 text-lg">{currentData.description}</p>
                </div>
              </div>

              {isLeaf && currentData.scentTags.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-lg font-bold mb-4">气味标签</h3>
                  <div className="flex flex-wrap gap-3">
                    {currentData.scentTags.map((tag, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-2 bg-[#faf7f1] border border-[#c8a36a] px-4 py-2 rounded-full text-[#795333]"
                      >
                        {tag.icon}
                        <span>{tag.label}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {isLeaf && currentData.materials.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-lg font-bold mb-4">推荐香材</h3>
                  <div className="flex flex-wrap gap-3">
                    {currentData.materials.map((material, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="bg-[#795333] text-white px-4 py-2 rounded-full text-sm"
                      >
                        {material}
                      </motion.span>
                    ))}
                  </div>
                </div>
              )}

              {isLeaf && (
                <div className="mt-8">
                  <button
                    onClick={handleGeneratePerfume}
                    className="bg-[#c8a36a] text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-[#b8925a] transition flex items-center gap-3"
                  >
                    <Sparkles size={20} />
                    生成专属香水
                  </button>

                  <AnimatePresence>
                    {generatedPerfume && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-6 bg-[#faf7f1] border-2 border-[#c8a36a] rounded-2xl p-6"
                      >
                        <h4 className="text-2xl font-bold text-[#795333] mb-4">{generatedPerfume}</h4>
                        <div className="space-y-3 text-gray-700">
                          <div className="flex items-center gap-3">
                            <span className="text-[#c8a36a] font-bold">前调：</span>
                            <span>{currentData.materials[0] || "白茶"}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-[#c8a36a] font-bold">中调：</span>
                            <span>{currentData.materials[1] || "檀木"}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-[#c8a36a] font-bold">后调：</span>
                            <span>{currentData.materials[2] || "麝香"}</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {currentData.children && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(currentData.children).map(([key, child], i) => (
                  <motion.button
                    key={key}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => handleNavigate(key)}
                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition text-left group"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold group-hover:text-[#795333] transition">
                        {child.name}
                      </h3>
                      <ChevronRight size={20} className="text-gray-400 group-hover:text-[#795333] transition" />
                    </div>
                    <p className="text-gray-500 text-sm">{child.description}</p>
                  </motion.button>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}