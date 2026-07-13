"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, MessageCircle, Award } from "lucide-react";

const topics = [
  { title: "江南雨后的茶香记忆", author: "香道中人", likes: 234, comments: 45 },
  { title: "我的第一瓶DIY香水：竹林清风", author: "调香新手", likes: 189, comments: 32 },
  { title: "虎丘夜游，那抹檀木香", author: "苏州小娘鱼", likes: 567, comments: 89 },
  { title: "影视气味：王家卫电影中的香港", author: "电影鼻子", likes: 445, comments: 67 },
  { title: "如何辨别天然檀香与合成檀香", author: "香料猎人", likes: 321, comments: 56 },
];

const rankings = [
  { name: "江南晨雾", creator: "香源官方", votes: 1234 },
  { name: "虎丘夜雨", creator: "姑苏墨客", votes: 987 },
  { name: "琥珀时光", creator: "调香师Lisa", votes: 856 },
  { name: "丝绒玫瑰", creator: "玫瑰控", votes: 743 },
  { name: "冰川雪松", creator: "北欧风", votes: 621 },
];

export default function CommunityContent() {
  return (
    <div className="min-h-screen pt-24 pb-12 px-4 md:px-8">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">香源社区</h1>
          <p className="text-gray-600 text-lg">分享气味故事，发现同好</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <MessageCircle size={24} className="text-[#795333]" />
              热门话题
            </h2>
            {topics.map((topic, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition cursor-pointer"
              >
                <h3 className="text-lg font-bold mb-2">{topic.title}</h3>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Users size={14} />
                    {topic.author}
                  </span>
                  <div className="flex gap-4">
                    <span className="flex items-center gap-1">
                      <TrendingUp size={14} />
                      {topic.likes}
                    </span>
                    <span>{topic.comments} 评论</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Award size={24} className="text-[#795333]" />
              香水排行榜
            </h2>
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              {rankings.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      i === 0 ? "bg-[#c8a36a] text-white" :
                      i === 1 ? "bg-[#b8b8b8] text-white" :
                      i === 2 ? "bg-[#cd7f32] text-white" :
                      "bg-gray-100 text-gray-600"
                    }`}>
                      {i + 1}
                    </span>
                    <div>
                      <div className="font-bold">{item.name}</div>
                      <div className="text-sm text-gray-500">{item.creator}</div>
                    </div>
                  </div>
                  <span className="text-[#795333] font-bold">{item.votes} 票</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}