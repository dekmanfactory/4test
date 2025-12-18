import React from 'react';
import { SummaryStyle, STYLE_LABELS, STYLE_DESCRIPTIONS, ORDERED_STYLES } from '../types';

interface StyleSelectorProps {
  selectedStyles: SummaryStyle[];
  onToggle: (style: SummaryStyle) => void;
  disabled: boolean;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyles, onToggle, disabled }) => {
  const styles = ORDERED_STYLES;

  const handleSelectAll = () => {
    // If all are selected, deselect all. Otherwise, select all.
    if (selectedStyles.length === styles.length) {
      styles.forEach(s => {
        if (selectedStyles.includes(s)) onToggle(s);
      });
    } else {
      styles.forEach(s => {
        if (!selectedStyles.includes(s)) onToggle(s);
      });
    }
  };

  const isAllSelected = selectedStyles.length === styles.length;

  return (
    <div className="w-full max-w-5xl mx-auto mb-8 animate-fade-in-up">
      <div className="flex items-center justify-between mb-4 px-1">
        <h3 className="text-lg font-semibold text-slate-700">출력 스타일 선택 (다중 선택 가능)</h3>
        <button 
          onClick={handleSelectAll}
          disabled={disabled}
          className="text-sm text-primary font-medium hover:underline disabled:opacity-50"
        >
          {isAllSelected ? '전체 해제' : '전체 선택'}
        </button>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
        {styles.map((style) => {
          const isSelected = selectedStyles.includes(style);
          return (
            <div key={style} className="relative group">
              <button
                onClick={() => onToggle(style)}
                disabled={disabled}
                className={`
                  w-full px-3 py-3 rounded-lg border text-sm font-medium transition-all duration-200 text-left
                  flex items-center gap-3 h-full
                  ${isSelected 
                    ? 'border-primary bg-blue-50 text-primary ring-1 ring-primary' 
                    : 'border-slate-200 bg-white text-slate-600 hover:border-primary/50 hover:bg-slate-50'}
                  ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                <div className={`
                  flex-shrink-0 w-5 h-5 rounded border flex items-center justify-center transition-colors
                  ${isSelected ? 'bg-primary border-primary' : 'bg-white border-slate-300'}
                `}>
                  {isSelected && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-white">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="truncate font-bold">{STYLE_LABELS[style].split('.')[1].trim()}</span>
                  <span className="text-[10px] text-slate-400 font-normal">{STYLE_LABELS[style].split('.')[0]}.</span>
                </div>
              </button>
              
              {/* Tooltip for Description */}
              <div className="absolute z-10 bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 p-2 bg-slate-800 text-white text-xs rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {STYLE_DESCRIPTIONS[style]}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
              </div>
            </div>
          );
        })}
      </div>
      <p className="text-xs text-slate-400 mt-2 text-right">
        * 선택한 스타일 개수만큼 시간이 소요됩니다.
      </p>
    </div>
  );
};