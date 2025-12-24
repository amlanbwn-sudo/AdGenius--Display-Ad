import React, { useState } from 'react';
import { BANNER_SIZES } from '../constants';
import { BannerSize } from '../types';
import { Smartphone, Monitor, Layout, Plus, Check } from 'lucide-react';

interface SizeSelectorProps {
  selectedSize: BannerSize;
  onSelect: (size: BannerSize) => void;
  customWidth: number;
  customHeight: number;
  setCustomWidth: (w: number) => void;
  setCustomHeight: (h: number) => void;
}

const SizeSelector: React.FC<SizeSelectorProps> = ({
  selectedSize,
  onSelect,
  customWidth,
  customHeight,
  setCustomWidth,
  setCustomHeight,
}) => {
  const [activeTab, setActiveTab] = useState<'Desktop' | 'Mobile' | 'Responsive' | 'Custom'>('Desktop');

  const categories = [
    { id: 'Desktop', icon: <Monitor className="w-4 h-4" /> },
    { id: 'Mobile', icon: <Smartphone className="w-4 h-4" /> },
    { id: 'Responsive', icon: <Layout className="w-4 h-4" /> },
    { id: 'Custom', icon: <Plus className="w-4 h-4" /> },
  ];

  const filteredSizes = BANNER_SIZES.filter((s) => s.category === activeTab);

  const handleCustomSelect = () => {
    onSelect({
      id: 'custom',
      label: 'Custom Size',
      width: customWidth,
      height: customHeight,
      category: 'Custom',
      description: 'User defined dimensions'
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex p-1 bg-slate-800 rounded-lg">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id as any)}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all ${
              activeTab === cat.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700'
            }`}
          >
            {cat.icon}
            <span className="hidden sm:inline">{cat.id}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 max-h-[300px] overflow-y-auto pr-1">
        {activeTab === 'Custom' ? (
          <div className="bg-slate-800 border border-slate-700 p-4 rounded-xl space-y-4">
            <h3 className="text-slate-300 font-medium text-sm">Define Dimensions</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-500 mb-1">Width (px)</label>
                <input
                  type="number"
                  value={customWidth}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 0;
                    setCustomWidth(val);
                    if (selectedSize.id === 'custom') {
                        onSelect({ ...selectedSize, width: val });
                    }
                  }}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">Height (px)</label>
                <input
                  type="number"
                  value={customHeight}
                  onChange={(e) => {
                     const val = parseInt(e.target.value) || 0;
                     setCustomHeight(val);
                     if (selectedSize.id === 'custom') {
                        onSelect({ ...selectedSize, height: val });
                    }
                  }}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
            <button
              onClick={handleCustomSelect}
              className={`w-full py-2 rounded-lg font-medium transition-colors ${
                selectedSize.id === 'custom' 
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500' 
                : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
             {selectedSize.id === 'custom' ? 'Selected' : 'Use Custom Size'}
            </button>
          </div>
        ) : (
          filteredSizes.map((size) => (
            <button
              key={size.id}
              onClick={() => onSelect(size)}
              className={`group relative flex flex-col items-start p-4 rounded-xl border transition-all text-left ${
                selectedSize.id === size.id
                  ? 'bg-blue-900/20 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.15)]'
                  : 'bg-slate-800 border-slate-700 hover:border-slate-600 hover:bg-slate-750'
              }`}
            >
               {selectedSize.id === size.id && (
                  <div className="absolute top-3 right-3 text-blue-400">
                    <Check className="w-5 h-5" />
                  </div>
               )}
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-sm font-semibold ${selectedSize.id === size.id ? 'text-blue-400' : 'text-slate-200'}`}>
                  {size.label}
                </span>
                <span className="text-xs bg-slate-900 text-slate-400 px-2 py-0.5 rounded-full border border-slate-700">
                  {size.width} × {size.height}
                </span>
              </div>
              <p className="text-xs text-slate-500 group-hover:text-slate-400 transition-colors">
                {size.description}
              </p>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default SizeSelector;
