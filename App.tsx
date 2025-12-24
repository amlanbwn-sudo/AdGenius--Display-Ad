import React, { useState, useRef } from 'react';
import { BannerSize, GeneratedImage } from './types';
import { BANNER_SIZES } from './constants';
import SizeSelector from './components/SizeSelector';
import ResultDisplay from './components/ResultDisplay';
import { generateBannerImage } from './services/geminiService';
import { Sparkles, Image as ImageIcon, X, Upload } from 'lucide-react';

const App: React.FC = () => {
  const [selectedSize, setSelectedSize] = useState<BannerSize>(BANNER_SIZES[0]);
  const [customWidth, setCustomWidth] = useState(500);
  const [customHeight, setCustomHeight] = useState(500);
  
  const [prompt, setPrompt] = useState('');
  const [referenceImage, setReferenceImage] = useState<File | null>(null);
  
  const [generatedImage, setGeneratedImage] = useState<GeneratedImage | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setReferenceImage(e.target.files[0]);
    }
  };

  const clearImage = () => {
    setReferenceImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Please describe what you want in your banner.");
      return;
    }
    
    setError(null);
    setLoading(true);

    try {
      const base64Url = await generateBannerImage(prompt, selectedSize, referenceImage);
      
      setGeneratedImage({
        url: base64Url,
        size: selectedSize,
        prompt: prompt,
        timestamp: Date.now()
      });
    } catch (err: any) {
      setError(err.message || "Failed to generate image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage.url;
      link.download = `ad-banner-${generatedImage.size.width}x${generatedImage.size.height}-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="min-h-screen p-6 md:p-10 flex items-center justify-center">
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Controls */}
        <div className="lg:col-span-4 space-y-6">
          <header className="mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-blue-400" />
              AdGenius
            </h1>
            <p className="text-slate-400 mt-2">Generate high-conversion display banners in seconds.</p>
          </header>

          <div className="space-y-6 bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
            
            {/* Size Section */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-3 uppercase tracking-wider">
                1. Select Size
              </label>
              <SizeSelector 
                selectedSize={selectedSize}
                onSelect={setSelectedSize}
                customWidth={customWidth}
                customHeight={customHeight}
                setCustomWidth={setCustomWidth}
                setCustomHeight={setCustomHeight}
              />
            </div>

            {/* Prompt Section */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-3 uppercase tracking-wider">
                2. Describe Your Ad
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="E.g., A minimalist sale banner for high-end sneakers, blue and white theme, '50% OFF' text in bold center."
                className="w-full h-32 bg-slate-900 border border-slate-700 rounded-xl p-4 text-slate-200 placeholder-slate-600 focus:ring-2 focus:ring-blue-500 outline-none resize-none transition-all"
              />
            </div>

            {/* Image Upload Section */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-3 uppercase tracking-wider">
                3. Reference Image (Optional)
              </label>
              
              {!referenceImage ? (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-700 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-slate-800/80 transition-all group"
                >
                  <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-3 group-hover:bg-blue-500/20 group-hover:text-blue-400 transition-colors">
                    <Upload className="w-5 h-5 text-slate-400 group-hover:text-blue-400" />
                  </div>
                  <p className="text-sm text-slate-400 font-medium">Click to upload logo or product</p>
                  <p className="text-xs text-slate-600 mt-1">PNG, JPG up to 5MB</p>
                </div>
              ) : (
                <div className="relative bg-slate-900 border border-slate-700 rounded-xl p-3 flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center overflow-hidden">
                    <ImageIcon className="w-5 h-5 text-slate-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-300 truncate">{referenceImage.name}</p>
                    <p className="text-xs text-slate-500">{(referenceImage.size / 1024).toFixed(0)} KB</p>
                  </div>
                  <button 
                    onClick={clearImage}
                    className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-red-400 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleImageUpload}
                accept="image/*"
                className="hidden"
              />
            </div>

            {/* Generate Button */}
            <div className="pt-2">
              <button
                onClick={handleGenerate}
                disabled={loading}
                className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform active:scale-95 flex items-center justify-center gap-2 ${
                  loading 
                    ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-blue-500/25 hover:from-blue-500 hover:to-purple-500'
                }`}
              >
                {loading ? (
                    'Generating...'
                ) : (
                    <>
                        <Sparkles className="w-5 h-5" />
                        Generate Banner
                    </>
                )}
              </button>
              {error && (
                <p className="mt-3 text-red-400 text-sm text-center bg-red-400/10 py-2 rounded-lg border border-red-400/20">{error}</p>
              )}
            </div>

          </div>
        </div>

        {/* Right Column: Result */}
        <div className="lg:col-span-8 h-full min-h-[500px]">
          <ResultDisplay 
            image={generatedImage} 
            loading={loading}
            onDownload={handleDownload}
          />
        </div>

      </div>
    </div>
  );
};

export default App;
