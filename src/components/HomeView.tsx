import React from 'react';
import { Play, Flame, Sparkles, Volume2, ArrowRight, Clock } from 'lucide-react';
import { Story, UserProgress, AmbientSoundType } from '../types';

interface HomeViewProps {
  stories: Story[];
  progress: UserProgress;
  onSelectStory: (id: string) => void;
  onOpenStoryDetail: (id: string) => void;
  onNavigateToTab: (tab: string) => void;
  onQuickAmbient: (type: AmbientSoundType) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  stories,
  progress,
  onSelectStory,
  onOpenStoryDetail,
  onNavigateToTab,
  onQuickAmbient,
}) => {
  const featuredStory = stories.find((s) => s.id === 'monkeys-paw') || stories[0];
  const continueStory = stories.find((s) => s.id === 'selfish-giant') || stories[1];

  const greetingTime = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'MORNING EDITION';
    if (hour < 18) return 'AFTERNOON EDITION';
    return 'EVENING EDITION';
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-6 pb-32 animate-fadeIn space-y-8">
      {/* Top Greeting Header */}
      <div className="flex items-center justify-between border-b border-[#1A1A1A]/15 dark:border-white/15 pb-4">
        <div>
          <span className="text-[10px] tracking-[0.25em] font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase block mb-0.5">
            {greetingTime()}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1A1A] dark:text-[#F7F5F2]">
            {progress.userName || 'Elena'}<span className="text-[#C5A059] dark:text-[#E8C16A]">.</span>
          </h1>
        </div>

        {/* Streak Pill */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1A1A1A] dark:bg-[#1E263D] text-[#F7F5F2] text-xs font-bold border border-[#1A1A1A] dark:border-white/10 shadow-sm">
          <Flame className="w-4 h-4 fill-[#C5A059] text-[#C5A059] dark:fill-[#E8C16A] dark:text-[#E8C16A]" />
          <span>{progress.streakDays || 5} Day Streak</span>
        </div>
      </div>

      {/* Continue Listening Banner */}
      <div>
        <div className="flex items-baseline justify-between mb-3">
          <span className="text-[10px] tracking-[0.25em] font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase">
            01. Resume Reading
          </span>
          <button
            onClick={() => onNavigateToTab('library')}
            className="text-xs font-bold text-[#1A1A1A] dark:text-[#F7F5F2] hover:text-[#C5A059] dark:hover:text-[#E8C16A] uppercase tracking-wider active:scale-95 transition-all"
          >
            The Archive &rarr;
          </button>
        </div>

        <div
          onClick={() => onSelectStory(continueStory.id)}
          className="bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/15 dark:border-white/10 rounded-2xl p-4 sm:p-5 cursor-pointer group hover:border-[#1A1A1A] dark:hover:border-[#E8C16A] active:scale-[0.99] transition-all duration-200 shadow-sm relative overflow-hidden"
        >
          <div className="flex gap-4 items-center">
            <div
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-cover bg-center flex-shrink-0 border border-[#1A1A1A]/15 dark:border-white/10 group-hover:scale-105 transition-transform duration-300"
              style={{ background: continueStory.cover }}
            />
            <div className="flex-1 min-w-0">
              <div className="text-[9px] font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase tracking-[0.2em] mb-1">
                {continueStory.category}
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1A1A1A] dark:text-[#F7F5F2] truncate leading-tight">
                {continueStory.title}
              </h3>
              <p className="text-xs text-[#555555] dark:text-[#A0A8C0] italic mb-3">by {continueStory.author}</p>

              {/* Progress bar */}
              <div className="w-full bg-[#E8E4DF] dark:bg-[#1E263D] h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#1A1A1A] dark:bg-[#E8C16A] h-full w-[45%]" />
              </div>
            </div>

            <div className="w-11 h-11 rounded-full bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#C5A059] dark:text-[#0D0F18] flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 active:scale-95 transition-transform duration-200">
              <Play className="w-5 h-5 fill-current ml-0.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Ambient Generator Bar */}
      <div className="p-4 rounded-2xl bg-[#E8E4DF]/70 dark:bg-[#161B2E] border border-[#1A1A1A]/15 dark:border-white/10">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-[#C5A059] dark:text-[#E8C16A]" />
            <span className="text-[10px] font-bold text-[#1A1A1A] dark:text-[#F7F5F2] uppercase tracking-[0.2em]">
              Background Ambiance
            </span>
          </div>
          <button
            onClick={() => onNavigateToTab('soundscapes')}
            className="text-xs font-bold text-[#1A1A1A] dark:text-[#F7F5F2] hover:text-[#C5A059] dark:hover:text-[#E8C16A] uppercase tracking-wider active:scale-95 transition-all"
          >
            Studio &rarr;
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { id: 'rain', label: 'Rain', emoji: '🌧️' },
            { id: 'fire', label: 'Fire', emoji: '🔥' },
            { id: 'wind', label: 'Breeze', emoji: '🍃' },
            { id: 'lullaby', label: 'Zen', emoji: '🌙' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onQuickAmbient(item.id as AmbientSoundType)}
              className="py-2.5 px-2 rounded-xl bg-[#FFFFFF] dark:bg-[#1E263D] border border-[#1A1A1A]/10 dark:border-white/10 hover:border-[#1A1A1A] dark:hover:border-[#E8C16A] active:scale-95 text-center transition-all duration-200 group shadow-sm"
            >
              <div className="text-base group-hover:scale-110 transition-transform mb-0.5">
                {item.emoji}
              </div>
              <div className="text-[10px] font-bold text-[#1A1A1A] dark:text-[#F7F5F2] uppercase tracking-wider">
                {item.label}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Tonight's Recommended Story */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] tracking-[0.25em] font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase">
            02. Lead Story / Recommendation
          </span>
          <span className="text-xs text-[#1A1A1A] dark:text-[#F7F5F2] font-bold uppercase tracking-wider flex items-center gap-1 bg-[#C5A059]/20 dark:bg-[#E8C16A]/20 px-2.5 py-0.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059] dark:text-[#E8C16A]" />
            <span>Featured</span>
          </span>
        </div>

        <div
          onClick={() => onOpenStoryDetail(featuredStory.id)}
          className="bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/20 dark:border-white/10 rounded-2xl overflow-hidden cursor-pointer group hover:border-[#1A1A1A] dark:hover:border-[#E8C16A] active:scale-[0.99] transition-all duration-200 shadow-sm"
        >
          <div
            className="aspect-[16/9] w-full bg-cover bg-center relative p-5 flex flex-col justify-between"
            style={{ background: featuredStory.cover }}
          >
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-md bg-[#1A1A1A]/90 text-[9px] font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase tracking-widest border border-white/10">
                {featuredStory.level} · {featuredStory.accent}
              </span>
              <span className="text-xs text-[#F7F5F2] bg-[#1A1A1A]/90 px-2.5 py-1 rounded-md border border-white/10 flex items-center gap-1 font-bold">
                <Clock className="w-3 h-3 text-[#C5A059] dark:text-[#E8C16A]" />
                <span>~{featuredStory.duration} min</span>
              </span>
            </div>
          </div>

          <div className="p-5">
            <h3 className="font-serif text-2xl font-bold text-[#1A1A1A] dark:text-[#F7F5F2] leading-snug mb-1 group-hover:text-[#C5A059] dark:group-hover:text-[#E8C16A] transition-colors">
              {featuredStory.title}
            </h3>
            <p className="text-xs text-[#555555] dark:text-[#A0A8C0] italic mb-3">by {featuredStory.author}</p>
            <p className="text-xs text-[#444444] dark:text-[#C0C8E0] leading-relaxed line-clamp-3 mb-4 font-serif">
              {featuredStory.desc}
            </p>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelectStory(featuredStory.id);
              }}
              className="w-full py-3 rounded-xl bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#F7F5F2] dark:text-[#0D0F18] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm group-hover:bg-[#C5A059] dark:group-hover:bg-[#F5DC8F] group-hover:text-[#1A1A1A] active:scale-98 transition-all duration-200"
            >
              <Play className="w-4 h-4 fill-current text-[#C5A059] dark:text-[#0D0F18] group-hover:text-[#1A1A1A]" />
              <span>Listen Now (~1 Hour)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Catalog Teaser Grid */}
      <div>
        <div className="flex items-center justify-between mb-3 border-b border-[#1A1A1A]/10 dark:border-white/10 pb-2">
          <span className="text-[10px] tracking-[0.25em] font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase">
            03. Classic Audio Portfolio
          </span>
          <button
            onClick={() => onNavigateToTab('library')}
            className="text-xs font-bold text-[#1A1A1A] dark:text-[#F7F5F2] hover:text-[#C5A059] dark:hover:text-[#E8C16A] uppercase tracking-wider flex items-center gap-1 active:scale-95 transition-all"
          >
            <span>Explore All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {stories.slice(2, 6).map((story) => (
            <div
              key={story.id}
              onClick={() => onOpenStoryDetail(story.id)}
              className="p-3.5 rounded-xl bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/10 dark:border-white/10 hover:border-[#1A1A1A] dark:hover:border-[#E8C16A] cursor-pointer flex items-center gap-3 active:scale-98 transition-all duration-200 group shadow-sm"
            >
              <div
                className="w-14 h-14 rounded-lg bg-cover bg-center flex-shrink-0 border border-[#1A1A1A]/10 dark:border-white/10"
                style={{ background: story.cover }}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#C5A059] dark:text-[#E8C16A]">
                  <span>{story.level}</span>
                  <span>·</span>
                  <span className="text-[#555555] dark:text-[#A0A8C0]">{story.accent}</span>
                </div>
                <h4 className="font-serif text-base font-bold text-[#1A1A1A] dark:text-[#F7F5F2] truncate group-hover:text-[#C5A059] dark:group-hover:text-[#E8C16A] transition-colors">
                  {story.title}
                </h4>
                <p className="text-[11px] text-[#555555] dark:text-[#A0A8C0] italic truncate">by {story.author}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#888888] dark:text-[#A0A8C0] group-hover:translate-x-1 group-hover:text-[#1A1A1A] dark:group-hover:text-[#F7F5F2] transition-all" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
