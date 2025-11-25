import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { ProcessingState } from './components/ProcessingState';
import { UploadZone } from './components/UploadZone';
import { ReplyResult } from './components/ReplyResult';
import { ModeSelector } from './components/ModeSelector';
import { analyzeChatScreenshot } from './services/geminiService';
import { AnalysisState, ChatMode } from './types';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AnalysisState>({
    status: 'idle',
    replies: [],
    mode: 'dating' // Default mode
  });

  const handleModeSelect = (mode: ChatMode) => {
    setAppState(prev => ({ ...prev, mode }));
  };

  const handleFileSelect = async (file: File) => {
    // Create local preview
    const previewUrl = URL.createObjectURL(file);
    const currentMode = appState.mode;
    
    try {
      setAppState(prev => ({ 
        ...prev,
        status: 'analyzing', 
        replies: [], 
        imagePreview: previewUrl 
      }));

      const replies = await analyzeChatScreenshot(file, currentMode);

      setAppState(prev => ({ 
        ...prev,
        status: 'completed', 
        replies,
        imagePreview: previewUrl
      }));

    } catch (error: any) {
      console.error(error);
      setAppState(prev => ({ 
        ...prev,
        status: 'error', 
        replies: [],
        imagePreview: previewUrl,
        error: error.message || 'Something went wrong.'
      }));
    }
  };

  const handleReset = () => {
    setAppState(prev => ({ ...prev, status: 'idle', replies: [] }));
  };

  return (
    <div className="min-h-[100dvh] bg-black text-white selection:bg-gray-800 flex flex-col">
      <div className="flex-1 w-full max-w-6xl mx-auto px-4 py-8 md:py-12 flex flex-col">
        
        <Hero />

        {/* Mode Selector and Upload - Only show when idle or error */}
        {appState.status === 'idle' || appState.status === 'error' ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex-1 flex flex-col justify-center">
            
            <ModeSelector 
              currentMode={appState.mode} 
              onModeSelect={handleModeSelect} 
            />

            <UploadZone onFileSelect={handleFileSelect} />
            
            <div className="mt-8 text-center">
               <p className="text-xs text-gray-500 max-w-lg mx-auto bg-gray-900/50 p-3 rounded-lg border border-gray-800">
                 隐私提示: AI 仅分析当前截图内容，不会保存您的聊天记录。
                 <br/>
                 Privacy Note: AI analyzes the screenshot locally and stateless.
               </p>
            </div>

            {appState.status === 'error' && (
              <div className="mt-6 max-w-xl mx-auto p-4 bg-red-900/20 border border-red-800 rounded-xl flex items-center gap-3 text-red-300">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p>{appState.error}</p>
              </div>
            )}
          </div>
        ) : null}

        {/* Processing State */}
        {appState.status === 'analyzing' && (
          <div className="flex-1 flex items-center justify-center">
            <ProcessingState status={appState.status} />
          </div>
        )}

        {/* Result State */}
        {appState.status === 'completed' && appState.replies.length > 0 && (
          <ReplyResult 
            replies={appState.replies} 
            imagePreview={appState.imagePreview}
            onReset={handleReset}
            mode={appState.mode}
          />
        )}

      </div>
    </div>
  );
};

export default App;