export type ChatMode = 'dating' | 'friend' | 'work';

export interface ReplyOption {
  tone: string;
  content: string;
  explanation: string;
}

export interface AnalysisState {
  status: 'idle' | 'analyzing' | 'completed' | 'error';
  replies: ReplyOption[];
  mode: ChatMode;
  error?: string;
  imagePreview?: string;
}

// Global declaration for the AI Studio key selection
declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    aistudio?: AIStudio;
  }
}