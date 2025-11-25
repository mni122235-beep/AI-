import React from 'react';
import { Loader2, ScanLine, MessageSquare, Brain } from 'lucide-react';

interface ProcessingStateProps {
  status: string;
}

export const ProcessingState: React.FC<ProcessingStateProps> = ({ status }) => {
  const steps = [
    { id: 'analyzing', label: 'Scanning Screenshot (OCR)', icon: ScanLine, color: 'text-blue-400' },
    { id: 'analyzing', label: 'Understanding Context', icon: Brain, color: 'text-purple-400' },
    { id: 'analyzing', label: 'Drafting Responses', icon: MessageSquare, color: 'text-green-400' },
  ];

  return (
    <div className="w-full max-w-xl mx-auto my-12">
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="relative">
          <div className="absolute inset-0 bg-green-500/20 blur-xl rounded-full animate-pulse" />
          <div className="relative p-6 bg-gray-900 rounded-2xl border border-gray-800 shadow-2xl">
            <Loader2 className="w-12 h-12 text-green-400 animate-spin" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-white">Analyzing Conversation</h3>
          <p className="text-gray-400">Our AI is reading the chat history to understand the nuance...</p>
        </div>

        <div className="flex gap-2 mt-4">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-bounce [animation-delay:-0.3s]"></span>
          <span className="w-2 h-2 rounded-full bg-green-500 animate-bounce [animation-delay:-0.15s]"></span>
          <span className="w-2 h-2 rounded-full bg-green-500 animate-bounce"></span>
        </div>
      </div>
    </div>
  );
};