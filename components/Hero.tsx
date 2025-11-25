import React from 'react';
import { MessageCircle, Zap, Shield } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden mb-8 text-center">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none" />
      
      <h1 className="relative z-10 text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
        WeChat
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 ml-3">
          AI Assistant
        </span>
      </h1>
      
      <p className="relative z-10 text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-8">
        不知道怎么回消息？上传聊天截图，AI 自动识别语境。<br/>
        无论是<span className="text-pink-400 font-bold mx-1">恋爱撩人</span>、<span className="text-green-400 font-bold mx-1">朋友互损</span>还是<span className="text-blue-400 font-bold mx-1">职场回复</span>，完美拿捏。
      </p>

      <div className="flex justify-center gap-6 text-sm font-medium text-gray-500">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-4 h-4 text-blue-400" />
          <span>精准语境识别</span>
        </div>
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-yellow-400" />
          <span>高情商回复</span>
        </div>
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-purple-400" />
          <span>职场避坑指南</span>
        </div>
      </div>
    </div>
  );
};