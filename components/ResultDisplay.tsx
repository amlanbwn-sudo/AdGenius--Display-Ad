import React from 'react';
import { GeneratedImage } from '../types';
import { Download, ExternalLink, RefreshCw } from 'lucide-react';

interface ResultDisplayProps {
  image: GeneratedImage | null;
  loading: boolean;
  onDownload: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ image, loading, onDownload }) => {
  if (loading) {
    return (
      <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-slate-900/50 rounded-2xl border-2 border-dashed border-slate-700 animate-pulse">
        <div className="relative w-20 h-20 mb-4">
          <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute top-2 left-2 w-16 h-16 border-4 border-purple-500 border-b-transparent rounded-full animate-spin-reverse"></div>
        </div>
        <p className="text-slate-400 font-medium">Generating your banner...</p>
        <p className="text-slate-600 text-sm mt-2">This usually takes about 5-10 seconds</p>
      </div>
    );
  }

  if (!image) {
    return (
      <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-slate-800 rounded-2xl border border-slate-700">
        <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mb-4 text-slate-500">
          <ExternalLink className="w-8 h-8" />
        </div>
        <h3 className="text-slate-300 font-medium text-lg mb-1">No Banner Generated Yet</h3>
        <p className="text-slate-500 text-sm max-w-xs text-center">
          Configure your settings on the left and click Generate to create your first ad banner.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 flex items-center justify-center bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-slate-900 rounded-2xl border border-slate-700 overflow-hidden relative p-8">
        {/* Background grid pattern for transparency illusion */}
        <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'linear-gradient(45deg, #334155 25%, transparent 25%), linear-gradient(-45deg, #334155 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #334155 75%), linear-gradient(-45deg, transparent 75%, #334155 75%)',
            backgroundSize: '20px 20px',
            backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
        }}></div>

        <img 
          src={image.url} 
          alt="Generated Banner" 
          className="max-w-full max-h-full shadow-2xl rounded-lg z-10 object-contain"
          style={{ 
             // Optional: Maintain rough aspect ratio display if needed, 
             // but object-contain usually handles it best
          }}
        />
        
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-white border border-white/10 z-20">
          {image.size.width} × {image.size.height}
        </div>
      </div>

      <div className="mt-6 flex gap-4 justify-end">
        <button 
           onClick={onDownload}
           className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-lg hover:shadow-blue-500/25"
        >
          <Download className="w-5 h-5" />
          Download PNG
        </button>
      </div>
    </div>
  );
};

export default ResultDisplay;
