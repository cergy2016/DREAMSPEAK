import React from 'react';
import { Play, Pause, ChevronUp } from 'lucide-react';
import { Story, Section } from '../types';

interface MiniPlayerProps {
  story: Story;
  currentSection: Section;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onExpand: () => void;
  progressPercent: number;
}

export const MiniPlayer: React.FC<MiniPlayerProps> = ({
  story,
  currentSection,
  isPlaying,
  onTogglePlay,
  onExpand,
  progressPercent,
}) => {
  return (
    <div className="fixed bottom-16 left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] max-w-lg z-30 transition-all animate-fadeIn">
      <div
        onClick={onExpand}
        className="backdrop-blur-2xl bg-[#1A1A1A] dark:bg-[#121625] border border-[#C5A059]/40 dark:border-white/15 rounded-2xl p-2.5 flex items-center justify-between gap-3 shadow-2xl cursor-pointer group active:scale-[0.99] transition-all duration-200 relative overflow-hidden"
      >
        {/* Top Progress bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-white/10">
          <div
            className="h-full bg-[#C5A059] dark:bg-[#E8C16A] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex items-center gap-3 min-w-0 flex-1 pt-1">
          <div
            className="w-11 h-11 rounded-lg bg-cover bg-center flex-shrink-0 shadow-md border border-white/10"
            style={{ background: story.cover }}
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="text-[9px] font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase tracking-[0.2em] truncate">
                {currentSection.label || story.title}
              </span>
              {isPlaying && (
                <div className="flex gap-0.5 items-end h-3">
                  <span className="w-0.5 h-2 bg-[#C5A059] dark:bg-[#E8C16A] rounded-full animate-bounce" />
                  <span className="w-0.5 h-3 bg-[#C5A059] dark:bg-[#E8C16A] rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-0.5 h-1.5 bg-[#C5A059] dark:bg-[#E8C16A] rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              )}
            </div>
            <h4 className="font-serif text-sm font-bold text-[#F7F5F2] truncate leading-snug">
              {currentSection.title}
            </h4>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0 pt-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onTogglePlay();
            }}
            className="w-10 h-10 rounded-full bg-[#C5A059] dark:bg-[#E8C16A] text-[#1A1A1A] dark:text-[#0D0F18] flex items-center justify-center shadow-md active:scale-95 transition-transform duration-200"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>
          <button
            onClick={onExpand}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-[#F7F5F2] flex items-center justify-center active:scale-95 transition-transform duration-200"
            title="Expand player"
            aria-label="Expand player"
          >
            <ChevronUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
