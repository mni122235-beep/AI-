import React, { useState } from 'react';
import { Copy, Check, MessageSquare, Heart, Sparkles, Coffee, Briefcase, Users, Zap } from 'lucide-react';
import { ReplyOption, ChatMode } from '../types';

interface ReplyResultProps {
  replies: ReplyOption[];
  imagePreview?: string;
  onReset: () => void;
  mode: ChatMode;
}

export const ReplyResult: React.FC<ReplyResultProps> = ({ replies, imagePreview, onReset, mode }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const getThemeColors = () => {
    switch (mode) {
      case 'dating': return { primary: 'text-pink-400', icon: Heart };
      case 'friend': return { primary: 'text-green-400', icon: Users };
      case 'work': return { primary: 'text-blue-400', icon: Briefcase };
      default: return { primary: 'text-gray-400', icon: MessageSquare };
    }
  };

  const theme = getThemeColors();
  const HeaderIcon = theme.icon;

  const getStyleForIndex = (index: number) => {
    // Customize logic based on mode if needed, but keeping general "Safe -> Fun -> Bold" progression per mode
    // Work mode: Professional -> Diplomatic -> Action
    
    if (mode === 'work') {
       switch(index) {
        case 0: return { icon: <Briefcase className="w-4 h-4" />, badge: "bg-blue-500/10 text-blue-400 border-blue-500/20", glow: "from-blue-500/5 to-transparent" };
        case 1: return { icon: <Coffee className="w-4 h-4" />, badge: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20", glow: "from-indigo-500/5 to-transparent" };
        case 2: return { icon: <Zap className="w-4 h-4" />, badge: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20", glow: "from-cyan-500/5 to-transparent" };
      }
    }
    
    if (mode === 'friend') {
       switch(index) {
        case 0: return { icon: <Users className="w-4 h-4" />, badge: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20", glow: "from-yellow-500/5 to-transparent" };
        case 1: return { icon: <Heart className="w-4 h-4" />, badge: "bg-green-500/10 text-green-400 border-green-500/20", glow: "from-green-500/5 to-transparent" };
        case 2: return { icon: <Sparkles className="w-4 h-4" />, badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20", glow: "from-emerald-500/5 to-transparent" };
      }
    }

    // Default (Dating)
    switch(index) {
      case 0: return { icon: <Coffee className="w-4 h-4" />, badge: "bg-teal-500/10 text-teal-400 border-teal-500/20", glow: "from-teal-500/5 to-transparent" };
      case 1: return { icon: <Sparkles className="w-4 h-4" />, badge: "bg-orange-500/10 text-orange-400 border-orange-500/20", glow: "from-orange-500/5 to-transparent" };
      case 2: return { icon: <Heart className="w-4 h-4" />, badge: "bg-pink-500/10 text-pink-400 border-pink-500/20", glow: "from-pink-500/5 to-transparent" };
    }
    
    return { icon: <MessageSquare className="w-4 h-4" />, badge: "bg-gray-700", glow: "from-gray-800" };
  };

  return (
    <div className="w-full max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="grid md:grid-cols-12 gap-6">
        
        {/* Screenshot Preview */}
        {imagePreview && (
          <div className="md:col-span-4 bg-gray-900 border border-gray-800 rounded-2xl p-2 h-fit sticky top-6">
            <p className="text-xs text-center text-gray-500 mb-2 uppercase tracking-widest font-bold">Analysis Context</p>
            <img 
              src={imagePreview} 
              alt="Chat Context" 
              className="w-full rounded-xl opacity-80 border border-gray-800"
            />
          </div>
        )}

        {/* Results List */}
        <div className={`${imagePreview ? 'md:col-span-8' : 'md:col-span-12'} space-y-4`}>
          <div className="flex items-center justify-between mb-2">
            <h3 className={`text-xl font-bold text-white flex items-center gap-2`}>
              <HeaderIcon className={`w-5 h-5 ${theme.primary}`} />
              AI Reply Options
            </h3>
            <button 
              onClick={onReset}
              className="text-sm text-gray-400 hover:text-white underline"
            >
              Start Over
            </button>
          </div>

          {replies.map((reply, index) => {
            const style = getStyleForIndex(index);
            
            return (
              <div 
                key={index} 
                className={`group bg-gray-900/80 border border-gray-800 rounded-2xl p-5 transition-all duration-300 relative overflow-hidden hover:border-gray-700`}
              >
                {/* Background Glow */}
                <div className={`absolute inset-0 bg-gradient-to-r ${style.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  <button
                    onClick={() => handleCopy(reply.content, index)}
                    className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 text-gray-300 transition-colors border border-gray-700"
                    title="Copy text"
                  >
                    {copiedIndex === index ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <div className="relative z-10 mb-3">
                  <span className={`
                    inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 border
                    ${style.badge}
                  `}>
                    {style.icon}
                    {reply.tone}
                  </span>
                  <p className="text-lg md:text-xl text-white font-medium leading-relaxed selection:bg-gray-700">
                    "{reply.content}"
                  </p>
                </div>
                
                <div className="relative z-10 pt-3 border-t border-gray-800/50">
                  <p className="text-sm text-gray-400">
                    <span className="text-gray-600 mr-2">💡</span>
                    {reply.explanation}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};