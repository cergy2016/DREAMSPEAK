import React from 'react';
import { Moon, Sun, Sparkles, Volume2, Search } from 'lucide-react';
import { UserProgress, AmbientSoundType } from '../types';

interface HeaderProps {
  progress: UserProgress;
  activeAmbient: AmbientSoundType;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenAmbient: () => void;
  onOpenSettings: () => void;
  onSearchClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  progress,
  activeAmbient,
  isDarkMode,
  onToggleDarkMode,
  onOpenAmbient,
  onOpenSettings,
  onSearchClick,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#F7F5F2]/90 dark:bg-[#0D0F18]/90 border-b border-[#1A1A1A]/15 dark:border-white/10 px-4 sm:px-6 py-3.5 flex items-center justify-between transition-colors duration-300">
      <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#C5A059] dark:text-[#0D0F18] shadow-sm group-hover:scale-105 transition-transform duration-200">
          <Moon className="w-4 h-4 fill-current" />
        </div>
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-2xl font-bold tracking-tight text-[#1A1A1A] dark:text-[#F7F5F2]">
              DREAMSPEAK
            </span>
            <span className="hidden sm:inline-block text-[9px] tracking-[0.25em] text-[#C5A059] dark:text-[#E8C16A] uppercase font-bold border-l border-[#1A1A1A]/20 dark:border-white/20 pl-2">
              Issue No. 08
            </span>
          </div>
          <span className="text-[9px] font-bold tracking-[0.2em] text-[#555555] dark:text-[#A0A8C0] uppercase block">
            The Audio Gazette
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {/* Dark Mode Toggle Button */}
        <button
          onClick={onToggleDarkMode}
          className="w-9 h-9 rounded-full bg-[#E8E4DF] dark:bg-[#1E263D] hover:bg-[#1A1A1A] dark:hover:bg-[#E8C16A] hover:text-[#F7F5F2] dark:hover:text-[#0D0F18] border border-[#1A1A1A]/15 dark:border-white/10 flex items-center justify-center text-[#1A1A1A] dark:text-[#F7F5F2] active:scale-90 transition-all duration-200 shadow-sm"
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label="Toggle theme"
        >
          {isDarkMode ? <Sun className="w-4 h-4 text-[#E8C16A]" /> : <Moon className="w-4 h-4 text-[#1A1A1A]" />}
        </button>

        {/* Search button */}
        <button
          onClick={onSearchClick}
          className="w-9 h-9 rounded-full bg-[#E8E4DF] dark:bg-[#1E263D] hover:bg-[#1A1A1A] dark:hover:bg-[#E8C16A] hover:text-[#F7F5F2] dark:hover:text-[#0D0F18] border border-[#1A1A1A]/15 dark:border-white/10 flex items-center justify-center text-[#1A1A1A] dark:text-[#F7F5F2] active:scale-90 transition-all duration-200 shadow-sm"
          title="Search stories"
          aria-label="Search stories"
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Ambient Soundscape Toggle */}
        <button
          onClick={onOpenAmbient}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border active:scale-95 transition-all duration-200 ${
            activeAmbient !== 'none'
              ? 'bg-[#C5A059] dark:bg-[#E8C16A] border-[#C5A059] text-[#1A1A1A] dark:text-[#0D0F18] shadow-sm'
              : 'bg-[#E8E4DF] dark:bg-[#1E263D] hover:bg-[#1A1A1A] dark:hover:bg-[#E8C16A] hover:text-[#F7F5F2] dark:hover:text-[#0D0F18] border-[#1A1A1A]/15 dark:border-white/10 text-[#1A1A1A] dark:text-[#F7F5F2]'
          }`}
          title="Ambient Soundscapes"
        >
          <Volume2 className="w-3.5 h-3.5" />
          <span className="hidden xs:inline capitalize">{activeAmbient === 'none' ? 'Ambient' : activeAmbient}</span>
        </button>

        {/* Level Badge */}
        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1A1A1A] dark:bg-[#1E263D] text-[#F7F5F2] text-xs font-bold uppercase tracking-wider border border-transparent dark:border-white/10">
          <Sparkles className="w-3 h-3 text-[#C5A059] dark:text-[#E8C16A]" />
          <span>{progress.userLevel}</span>
        </div>

        {/* Profile/Settings button */}
        <button
          onClick={onOpenSettings}
          className="w-9 h-9 rounded-full bg-[#C5A059] dark:bg-[#E8C16A] text-[#1A1A1A] dark:text-[#0D0F18] font-bold text-xs shadow-sm transition-transform active:scale-90 hover:scale-105 flex items-center justify-center border border-[#1A1A1A]/20 dark:border-white/20"
          title="Settings & Profile"
          aria-label="Settings and profile"
        >
          {progress.userName ? progress.userName.charAt(0).toUpperCase() : 'E'}
        </button>
      </div>
    </header>
  );
};

