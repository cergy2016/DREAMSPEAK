import React from 'react';
import { UserProgress, Story } from '../types';
import { BookOpen, Sparkles } from 'lucide-react';

interface ProgressViewProps {
  progress: UserProgress;
  stories: Story[];
}

export const ProgressView: React.FC<ProgressViewProps> = ({ progress }) => {
  const totalCompletedSections = Object.keys(progress.completedSections || {}).filter(
    (k) => progress.completedSections[k]
  ).length;

  const totalListeningHours = (progress.totalListeningSeconds / 3600).toFixed(1);

  const daysOfWeek = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  const achievements = [
    { title: 'Night Owl Listener', desc: 'Listened after 9 PM', unlocked: true, icon: '🌙' },
    { title: '5-Day Streak', desc: 'Maintained a 5-day habit', unlocked: progress.streakDays >= 5, icon: '🔥' },
    { title: 'Story Scholar', desc: 'Completed 3 full stories', unlocked: totalCompletedSections >= 5, icon: '📚' },
    { title: 'Vocabulary Champion', desc: 'Mastered 20 key terms', unlocked: totalCompletedSections >= 3, icon: '✨' },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-6 pb-32 animate-fadeIn space-y-6">
      {/* Header */}
      <div className="border-b border-[#1A1A1A]/15 dark:border-white/15 pb-4">
        <span className="text-[10px] tracking-[0.25em] font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase block mb-0.5">
          Journal & Metrics
        </span>
        <h1 className="font-serif text-3xl font-bold text-[#1A1A1A] dark:text-[#F7F5F2]">Your Progress</h1>
        <p className="text-xs text-[#555555] dark:text-[#A0A8C0] mt-1">A serene look at your English listening journey.</p>
      </div>

      {/* Main Hero Metrics Card */}
      <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/20 dark:border-white/10 shadow-sm space-y-6 relative overflow-hidden">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="text-[9px] font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase tracking-[0.2em] block">
              TOTAL LISTENING
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="font-serif text-4xl sm:text-5xl font-bold text-[#1A1A1A] dark:text-[#F7F5F2]">
                {totalListeningHours}
              </span>
              <span className="text-xs text-[#555555] dark:text-[#A0A8C0] font-bold uppercase">hours</span>
            </div>
          </div>

          <div>
            <span className="text-[9px] font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase tracking-[0.2em] block">
              CURRENT STREAK
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="font-serif text-4xl sm:text-5xl font-bold text-[#1A1A1A] dark:text-[#F7F5F2]">
                {progress.streakDays || 5}
              </span>
              <span className="text-xs text-[#555555] dark:text-[#A0A8C0] font-bold uppercase">days</span>
            </div>
          </div>
        </div>

        {/* 7-Day Streak Row */}
        <div className="pt-4 border-t border-[#1A1A1A]/10 dark:border-white/10">
          <span className="text-[9px] text-[#555555] dark:text-[#A0A8C0] font-bold uppercase tracking-[0.2em] block mb-2">
            THIS WEEK'S HABIT
          </span>
          <div className="flex justify-between items-center">
            {daysOfWeek.map((day, idx) => {
              const isDone = idx < (progress.streakDays || 5);
              return (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      isDone
                        ? 'bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#C5A059] dark:text-[#0D0F18]'
                        : 'bg-[#E8E4DF] dark:bg-[#1E263D] text-[#888888] dark:text-[#A0A8C0]'
                    }`}
                  >
                    {isDone ? '✓' : day}
                  </div>
                  <span className="text-[9px] font-bold text-[#888888] dark:text-[#A0A8C0]">{day}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/15 dark:border-white/10 flex items-center gap-3 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#C5A059] dark:text-[#0D0F18] flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <div className="text-lg font-serif font-bold text-[#1A1A1A] dark:text-[#F7F5F2]">
              {totalCompletedSections}
            </div>
            <div className="text-[11px] font-bold text-[#555555] dark:text-[#A0A8C0] uppercase tracking-wider">Chapters Finished</div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/15 dark:border-white/10 flex items-center gap-3 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#C5A059] dark:text-[#0D0F18] flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="text-lg font-serif font-bold text-[#1A1A1A] dark:text-[#F7F5F2]">
              {totalCompletedSections * 6}
            </div>
            <div className="text-[11px] font-bold text-[#555555] dark:text-[#A0A8C0] uppercase tracking-wider">Words Mastered</div>
          </div>
        </div>
      </div>

      {/* Badges / Achievements */}
      <div>
        <span className="text-[10px] tracking-[0.25em] font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase block mb-1">
          Honors & Badges
        </span>
        <h3 className="font-serif text-xl font-bold text-[#1A1A1A] dark:text-[#F7F5F2] mb-3">Achievements</h3>
        <div className="grid grid-cols-2 gap-3">
          {achievements.map((item, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border transition-all shadow-sm ${
                item.unlocked
                  ? 'bg-[#FFFFFF] dark:bg-[#161B2E] border-[#1A1A1A] dark:border-[#E8C16A] text-[#1A1A1A] dark:text-[#F7F5F2]'
                  : 'bg-[#E8E4DF]/50 dark:bg-[#1E263D]/50 border-[#1A1A1A]/10 dark:border-white/10 text-[#888888] dark:text-[#A0A8C0] opacity-60'
              }`}
            >
              <div className="text-2xl mb-1.5">{item.icon}</div>
              <h4 className="font-serif text-sm font-bold text-[#1A1A1A] dark:text-[#F7F5F2]">{item.title}</h4>
              <p className="text-[11px] text-[#555555] dark:text-[#A0A8C0] mt-0.5">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
