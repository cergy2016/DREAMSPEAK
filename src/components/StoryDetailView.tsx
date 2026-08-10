import React from 'react';
import { ArrowLeft, Play, Clock, Volume2 } from 'lucide-react';
import { Story } from '../types';

interface StoryDetailViewProps {
  story: Story;
  onBack: () => void;
  onSelectStory: (id: string, chapterIndex?: number) => void;
  completedSections: Record<string, boolean>;
}

export const StoryDetailView: React.FC<StoryDetailViewProps> = ({
  story,
  onBack,
  onSelectStory,
  completedSections,
}) => {
  return (
    <div className="max-w-2xl mx-auto pb-32 animate-fadeIn">
      {/* Top Hero Artwork Header */}
      <div
        className="relative aspect-[16/10] w-full bg-cover bg-center p-6 flex flex-col justify-between"
        style={{ background: story.cover }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/40 to-black/30" />

        <div className="relative z-10 flex items-center justify-between">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-[#F7F5F2] flex items-center justify-center hover:bg-black/80 active:scale-95 transition-all"
            aria-label="Back to library"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="px-3 py-1 rounded-md bg-[#1A1A1A]/90 text-xs font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase tracking-wider border border-white/10">
            {story.level} · {story.accent}
          </span>
        </div>

        <div className="relative z-10">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#F7F5F2] leading-tight mb-1">
            {story.title}
          </h1>
          <p className="text-xs text-[#E8E4DF] italic">by {story.author}</p>
        </div>
      </div>

      <div className="px-4 sm:px-6 -mt-4 relative z-10 space-y-6">
        {/* Play Primary CTA */}
        <button
          onClick={() => onSelectStory(story.id, 0)}
          className="w-full py-4 rounded-xl bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#F7F5F2] dark:text-[#0D0F18] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:bg-[#C5A059] dark:hover:bg-[#F5DC8F] hover:text-[#1A1A1A] active:scale-98 transition-all duration-200"
        >
          <Play className="w-5 h-5 fill-current text-[#C5A059] dark:text-[#0D0F18]" />
          <span>Start Listening (~{story.duration} min)</span>
        </button>

        {/* Story Description */}
        <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/15 dark:border-white/10 space-y-3 shadow-sm">
          <span className="text-[10px] font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase tracking-[0.2em] block">
            About This Story
          </span>
          <p className="text-xs text-[#444444] dark:text-[#C0C8E0] leading-relaxed font-serif">{story.desc}</p>
          <div className="flex items-center gap-4 pt-2 text-xs text-[#555555] dark:text-[#A0A8C0] border-t border-[#1A1A1A]/10 dark:border-white/10 font-bold uppercase tracking-wider">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#C5A059] dark:text-[#E8C16A]" />
              <span>{story.duration} min duration</span>
            </span>
            <span>Narrator: {story.narrator}</span>
          </div>
        </div>

        {/* Chapters List */}
        <div>
          <span className="text-[10px] tracking-[0.25em] font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase block mb-2">
            Chapter Contents
          </span>
          <h3 className="font-serif text-xl font-bold text-[#1A1A1A] dark:text-[#F7F5F2] mb-3">Chapters</h3>
          <div className="space-y-2.5">
            {story.sections.map((sec, idx) => {
              const isDone = completedSections[`${story.id}:${sec.id}`];

              return (
                <div
                  key={sec.id}
                  onClick={() => onSelectStory(story.id, idx)}
                  className="p-3.5 rounded-xl bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/15 dark:border-white/10 hover:border-[#1A1A1A] dark:hover:border-[#E8C16A] cursor-pointer flex items-center justify-between active:scale-[0.99] transition-all duration-200 group shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                        isDone
                          ? 'bg-emerald-800 text-white'
                          : 'bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#C5A059] dark:text-[#0D0F18]'
                      }`}
                    >
                      {isDone ? '✓' : idx + 1}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#1A1A1A] dark:text-[#F7F5F2] group-hover:text-[#C5A059] dark:group-hover:text-[#E8C16A] transition-colors">
                        {sec.title}
                      </h4>
                      <span className="text-[10px] font-bold text-[#888888] dark:text-[#A0A8C0] uppercase tracking-wider">{sec.label}</span>
                    </div>
                  </div>

                  <Play className="w-4 h-4 text-[#888888] dark:text-[#A0A8C0] group-hover:text-[#1A1A1A] dark:group-hover:text-[#F7F5F2] transition-colors" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Vocabulary Preview */}
        {story.sections[0]?.vocab?.length > 0 && (
          <div>
            <span className="text-[10px] tracking-[0.25em] font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase block mb-1">
              Glossary
            </span>
            <h3 className="font-serif text-xl font-bold text-[#1A1A1A] dark:text-[#F7F5F2] mb-3">
              Key Vocabulary Preview
            </h3>
            <div className="space-y-2.5">
              {story.sections[0].vocab.slice(0, 4).map((v, vIdx) => (
                <div key={vIdx} className="p-3.5 rounded-xl bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/15 dark:border-white/10 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-serif text-base font-bold text-[#1A1A1A] dark:text-[#F7F5F2]">{v.word}</span>
                    <button
                      onClick={() => {
                        const u = new SpeechSynthesisUtterance(v.word);
                        u.lang = 'en-US';
                        window.speechSynthesis.speak(u);
                      }}
                      className="p-1 rounded-full text-[#888888] dark:text-[#A0A8C0] hover:text-[#1A1A1A] dark:hover:text-[#F7F5F2] active:scale-95 transition-all"
                      title="Pronounce"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-[#555555] dark:text-[#A0A8C0] font-serif">{v.trans}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
