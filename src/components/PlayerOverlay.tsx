import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  Moon,
  Clock,
  Mic,
  FolderUp,
  CheckCircle2,
  Sparkles,
  HelpCircle,
  BookOpen,
  Headphones,
  ChevronRight,
  SlidersHorizontal,
} from 'lucide-react';
import { Story, PlayerTab, AmbientSoundType } from '../types';
import { ambientEngine } from '../services/ambientAudio';

interface PlayerOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  story: Story;
  currentSectionIndex: number;
  onSelectSection: (index: number) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  currentTime: number;
  duration: number;
  onSeek: (seconds: number) => void;
  speed: number;
  onSetSpeed: (speed: number) => void;
  useSpeechSynthesis: boolean;
  onToggleSpeechSynthesis: () => void;
  ambientSound: AmbientSoundType;
  onSetAmbientSound: (sound: AmbientSoundType) => void;
  ambientVolume: number;
  onSetAmbientVolume: (vol: number) => void;
  sleepTimerMinutes: number | null;
  onSetSleepTimer: (minutes: number | null) => void;
  completedSections: Record<string, boolean>;
  onFileUpload: (files: FileList) => void;
  hasCustomAudio: boolean;
}

export const PlayerOverlay: React.FC<PlayerOverlayProps> = ({
  isOpen,
  onClose,
  story,
  currentSectionIndex,
  onSelectSection,
  isPlaying,
  onTogglePlay,
  currentTime,
  duration,
  onSeek,
  speed,
  onSetSpeed,
  useSpeechSynthesis,
  onToggleSpeechSynthesis,
  ambientSound,
  onSetAmbientSound,
  ambientVolume,
  onSetAmbientVolume,
  sleepTimerMinutes,
  onSetSleepTimer,
  completedSections,
  onFileUpload,
  hasCustomAudio,
}) => {
  const [activeTab, setActiveTab] = useState<PlayerTab>('chapters');
  const [showSleepModal, setShowSleepModal] = useState(false);
  const [showQuestionAnswers, setShowQuestionAnswers] = useState<Record<number, boolean>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);
  const transcriptContainerRef = useRef<HTMLDivElement>(null);

  const section = story.sections[currentSectionIndex] || story.sections[0];

  // Calculate current sentence index based on timestamp
  const activeSentenceIndex =
    duration > 0 && section?.transcript?.length
      ? Math.min(
          section.transcript.length - 1,
          Math.floor((currentTime / duration) * section.transcript.length)
        )
      : 0;

  // Auto-scroll transcript to active sentence
  useEffect(() => {
    if (activeTab === 'transcript' && transcriptContainerRef.current) {
      const activeEl = transcriptContainerRef.current.children[activeSentenceIndex] as HTMLElement;
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [activeSentenceIndex, activeTab]);

  if (!isOpen) return null;

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed inset-0 z-50 bg-[#F7F5F2] dark:bg-[#0D0F18] text-[#1A1A1A] dark:text-[#F7F5F2] overflow-y-auto animate-fadeIn flex flex-col">
      {/* Background fine grid overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative max-w-2xl mx-auto w-full px-4 sm:px-6 py-6 flex-1 flex flex-col justify-between">
        {/* Top Header */}
        <div className="flex items-center justify-between mb-6 border-b border-[#1A1A1A]/15 dark:border-white/15 pb-4">
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#F7F5F2] dark:text-[#0D0F18] flex items-center justify-center hover:bg-[#C5A059] active:scale-95 transition-all duration-200 shadow-sm"
            aria-label="Close player"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-center">
            <span className="text-[9px] tracking-[0.2em] uppercase text-[#C5A059] dark:text-[#E8C16A] block font-bold">
              NOW PLAYING
            </span>
            <span className="text-xs font-serif font-bold text-[#1A1A1A] dark:text-[#F7F5F2]">{section?.label || 'Chapter'}</span>
          </div>

          <button
            onClick={() => setShowSleepModal(true)}
            className={`w-10 h-10 rounded-full border flex items-center justify-center active:scale-95 transition-all duration-200 shadow-sm ${
              sleepTimerMinutes !== null
                ? 'bg-[#C5A059] dark:bg-[#E8C16A] text-[#1A1A1A] dark:text-[#0D0F18] border-[#1A1A1A] dark:border-[#E8C16A]'
                : 'bg-[#FFFFFF] dark:bg-[#161B2E] text-[#1A1A1A] dark:text-[#F7F5F2] border-[#1A1A1A]/15 dark:border-white/10 hover:border-[#1A1A1A]'
            }`}
            title="Sleep Timer"
            aria-label="Sleep timer"
          >
            <Clock className="w-4 h-4" />
          </button>
        </div>

        {/* Custom Audio Loader Banner / Alert */}
        <div className="flex justify-between items-center mb-4 px-3 py-2 bg-[#FFFFFF] dark:bg-[#161B2E] rounded-xl border border-[#1A1A1A]/15 dark:border-white/10 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold text-[#555555] dark:text-[#A0A8C0] uppercase tracking-wider">
            <Headphones className="w-4 h-4 text-[#C5A059] dark:text-[#E8C16A]" />
            <span>{hasCustomAudio ? 'Custom Audio Loaded' : 'Built-in Narration Ready'}</span>
          </div>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="text-xs text-[#1A1A1A] dark:text-[#F7F5F2] hover:text-[#C5A059] dark:hover:text-[#E8C16A] uppercase font-bold tracking-wider flex items-center gap-1 active:scale-95 transition-transform"
          >
            <FolderUp className="w-3.5 h-3.5 text-[#C5A059] dark:text-[#E8C16A]" />
            <span>Upload Audio</span>
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={(e) => e.target.files && onFileUpload(e.target.files)}
            multiple
            accept="audio/*"
            className="hidden"
          />
        </div>

        {/* Artwork */}
        <div
          className="relative aspect-video sm:aspect-square w-full rounded-2xl overflow-hidden mb-6 shadow-md border border-[#1A1A1A]/15 dark:border-white/10 flex flex-col justify-end p-6"
          style={{ background: story.cover }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-black/20" />

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-md bg-[#1A1A1A]/90 border border-white/10 text-[#C5A059] dark:text-[#E8C16A] uppercase tracking-wider">
                {story.level}
              </span>
              <span className="text-xs text-[#E8E4DF] font-bold">{story.accent}</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F7F5F2] leading-tight mb-1">
              {story.title}
            </h2>
            <p className="text-xs text-[#E8E4DF] italic">by {story.author}</p>
          </div>
        </div>

        {/* Title & Narrator */}
        <div className="text-center mb-4">
          <h3 className="font-serif text-xl font-bold text-[#1A1A1A] dark:text-[#F7F5F2]">{section?.title}</h3>
          <p className="text-xs text-[#555555] dark:text-[#A0A8C0] italic mt-0.5">Narrated by {story.narrator}</p>
        </div>

        {/* Time Progress Slider */}
        <div className="mb-6">
          <div
            className="relative h-2 rounded-full bg-[#E8E4DF] dark:bg-[#1E263D] cursor-pointer overflow-hidden group border border-[#1A1A1A]/10 dark:border-white/10"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const pct = (e.clientX - rect.left) / rect.width;
              onSeek(pct * duration);
            }}
          >
            <div
              className="absolute top-0 bottom-0 left-0 bg-[#1A1A1A] dark:bg-[#E8C16A] rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex justify-between items-center mt-2 text-xs text-[#555555] dark:text-[#A0A8C0] font-mono font-bold">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Main Playback Controls */}
        <div className="flex items-center justify-between mb-8 px-2">
          {/* Speed Button */}
          <button
            onClick={() => {
              const speeds = [0.75, 1.0, 1.25, 1.5];
              const idx = speeds.indexOf(speed);
              onSetSpeed(speeds[(idx + 1) % speeds.length]);
            }}
            className="w-11 h-11 rounded-full bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/20 dark:border-white/15 text-[#1A1A1A] dark:text-[#F7F5F2] text-xs font-bold hover:border-[#1A1A1A] active:scale-95 transition-all duration-200 shadow-sm"
            title="Playback Speed"
          >
            {speed}x
          </button>

          {/* Rewind 15s */}
          <button
            onClick={() => onSeek(Math.max(0, currentTime - 15))}
            className="w-11 h-11 rounded-full bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/20 dark:border-white/15 text-[#1A1A1A] dark:text-[#F7F5F2] hover:text-[#C5A059] dark:hover:text-[#E8C16A] flex items-center justify-center active:scale-95 transition-all duration-200 shadow-sm"
            title="Rewind 15s"
            aria-label="Rewind 15 seconds"
          >
            <RotateCcw className="w-5 h-5" />
          </button>

          {/* Play/Pause Main Button */}
          <button
            onClick={onTogglePlay}
            className="w-16 h-16 rounded-full bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#C5A059] dark:text-[#0D0F18] flex items-center justify-center shadow-md hover:bg-[#C5A059] dark:hover:bg-[#F5DC8F] active:scale-95 transition-all duration-200"
            aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
          >
            {isPlaying ? (
              <Pause className="w-7 h-7 fill-current" />
            ) : (
              <Play className="w-7 h-7 fill-current ml-1" />
            )}
          </button>

          {/* Fast Forward 30s */}
          <button
            onClick={() => onSeek(Math.min(duration, currentTime + 30))}
            className="w-11 h-11 rounded-full bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/20 dark:border-white/15 text-[#1A1A1A] dark:text-[#F7F5F2] hover:text-[#C5A059] dark:hover:text-[#E8C16A] flex items-center justify-center active:scale-95 transition-all duration-200 shadow-sm"
            title="Forward 30s"
            aria-label="Forward 30 seconds"
          >
            <RotateCw className="w-5 h-5" />
          </button>

          {/* Speech Synthesis Fallback Toggle */}
          <button
            onClick={onToggleSpeechSynthesis}
            className={`w-11 h-11 rounded-full border flex items-center justify-center active:scale-95 transition-all duration-200 shadow-sm ${
              useSpeechSynthesis
                ? 'bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#C5A059] dark:text-[#0D0F18] border-[#1A1A1A] dark:border-[#E8C16A]'
                : 'bg-[#FFFFFF] dark:bg-[#161B2E] text-[#555555] dark:text-[#A0A8C0] border-[#1A1A1A]/20 dark:border-white/15 hover:text-[#1A1A1A]'
            }`}
            title={useSpeechSynthesis ? 'Using Voice Reader (TTS)' : 'Using Audio Track'}
            aria-label="Toggle voice reader"
          >
            <Mic className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#1A1A1A]/15 dark:border-white/15 mb-6 overflow-x-auto no-scrollbar gap-1">
          {[
            { id: 'chapters', label: 'Chapters', icon: BookOpen },
            { id: 'transcript', label: 'Transcript', icon: Sparkles },
            { id: 'vocab', label: 'Vocabulary', icon: CheckCircle2 },
            { id: 'questions', label: 'Questions', icon: HelpCircle },
            { id: 'ambient', label: 'Ambient Sound', icon: Volume2 },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as PlayerTab)}
                className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded-t-xl transition-all whitespace-nowrap border-b-2 active:scale-95 ${
                  isActive
                    ? 'border-[#1A1A1A] dark:border-[#E8C16A] text-[#1A1A1A] dark:text-[#F7F5F2] bg-[#FFFFFF] dark:bg-[#161B2E]'
                    : 'border-transparent text-[#888888] dark:text-[#A0A8C0] hover:text-[#1A1A1A] dark:hover:text-[#F7F5F2]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-[#C5A059] dark:text-[#E8C16A]" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Contents */}
        <div className="flex-1 min-h-[220px] pb-10">
          {/* Chapters Tab */}
          {activeTab === 'chapters' && (
            <div className="space-y-2.5">
              {story.sections.map((sec, idx) => {
                const isSelected = idx === currentSectionIndex;
                const key = `${story.id}:${sec.id}`;
                const isDone = completedSections[key];

                return (
                  <div
                    key={sec.id}
                    onClick={() => onSelectSection(idx)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between active:scale-[0.99] duration-200 shadow-sm ${
                      isSelected
                        ? 'bg-[#FFFFFF] dark:bg-[#161B2E] border-[#1A1A1A] dark:border-[#E8C16A] ring-1 ring-[#1A1A1A] dark:ring-[#E8C16A]'
                        : 'bg-[#FFFFFF] dark:bg-[#161B2E] border-[#1A1A1A]/15 dark:border-white/10 hover:border-[#1A1A1A] dark:hover:border-[#E8C16A]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                          isDone
                            ? 'bg-emerald-800 text-white'
                            : isSelected
                            ? 'bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#C5A059] dark:text-[#0D0F18]'
                            : 'bg-[#E8E4DF] dark:bg-[#1E263D] text-[#888888] dark:text-[#A0A8C0]'
                        }`}
                      >
                        {isDone ? '✓' : idx + 1}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#1A1A1A] dark:text-[#F7F5F2]">{sec.title}</h4>
                        <span className="text-[10px] font-bold text-[#888888] dark:text-[#A0A8C0] uppercase tracking-wider">
                          {sec.label}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {isSelected && isPlaying && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#C5A059] dark:text-[#E8C16A] animate-pulse">
                          Playing
                        </span>
                      )}
                      <ChevronRight className="w-4 h-4 text-[#888888] dark:text-[#A0A8C0]" />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Transcript Tab */}
          {activeTab === 'transcript' && (
            <div
              ref={transcriptContainerRef}
              className="space-y-3 max-h-[320px] overflow-y-auto pr-2 scroll-smooth"
            >
              {section?.transcript?.map((sentence, sIdx) => {
                const isActive = sIdx === activeSentenceIndex;
                return (
                  <p
                    key={sIdx}
                    onClick={() => {
                      if (duration > 0) {
                        const targetTime = (sIdx / section.transcript.length) * duration;
                        onSeek(targetTime);
                      }
                    }}
                    className={`p-3.5 rounded-xl text-sm leading-relaxed transition-all cursor-pointer font-serif active:scale-[0.99] duration-200 ${
                      isActive
                        ? 'bg-[#FFFFFF] dark:bg-[#161B2E] border-l-4 border-[#C5A059] dark:border-[#E8C16A] text-[#1A1A1A] dark:text-[#F7F5F2] font-bold shadow-sm'
                        : 'text-[#555555] dark:text-[#A0A8C0] hover:bg-[#FFFFFF] dark:hover:bg-[#161B2E] hover:text-[#1A1A1A] dark:hover:text-[#F7F5F2]'
                    }`}
                  >
                    {sentence}
                  </p>
                );
              })}
            </div>
          )}

          {/* Vocabulary Tab */}
          {activeTab === 'vocab' && (
            <div className="space-y-3">
              {section?.vocab && section.vocab.length > 0 ? (
                section.vocab.map((v, vIdx) => (
                  <div key={vIdx} className="p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/15 dark:border-white/10 shadow-sm">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-serif text-lg font-bold text-[#1A1A1A] dark:text-[#F7F5F2]">{v.word}</h4>
                      <button
                        onClick={() => {
                          const u = new SpeechSynthesisUtterance(v.word);
                          u.lang = 'en-US';
                          window.speechSynthesis.speak(u);
                        }}
                        className="p-1 rounded-full text-[#888888] dark:text-[#A0A8C0] hover:text-[#1A1A1A] dark:hover:text-[#F7F5F2] active:scale-95 transition-all"
                        title="Listen pronunciation"
                        aria-label={`Listen pronunciation of ${v.word}`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs font-serif text-[#1A1A1A] dark:text-[#F7F5F2] mb-2">{v.trans}</p>
                    {v.ex && <p className="text-xs text-[#555555] dark:text-[#A0A8C0] italic font-serif">"{v.ex}"</p>}
                  </div>
                ))
              ) : (
                <p className="text-xs text-[#888888] dark:text-[#A0A8C0] text-center py-6 font-bold uppercase tracking-wider">
                  No vocabulary items for this chapter.
                </p>
              )}
            </div>
          )}

          {/* Questions Tab */}
          {activeTab === 'questions' && (
            <div className="space-y-3">
              {section?.questions && section.questions.length > 0 ? (
                section.questions.map((q, qIdx) => (
                  <div key={qIdx} className="p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/15 dark:border-white/10 shadow-sm">
                    <p className="text-xs font-serif font-bold text-[#1A1A1A] dark:text-[#F7F5F2] mb-3">
                      {qIdx + 1}. {q.q}
                    </p>
                    <button
                      onClick={() =>
                        setShowQuestionAnswers((prev) => ({ ...prev, [qIdx]: !prev[qIdx] }))
                      }
                      className="px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#F7F5F2] dark:text-[#0D0F18] hover:bg-[#C5A059] active:scale-95 transition-all duration-200"
                    >
                      {showQuestionAnswers[qIdx] ? 'Hide Answer' : 'Show Answer'}
                    </button>
                    {showQuestionAnswers[qIdx] && (
                      <p className="mt-3 text-xs text-[#444444] dark:text-[#C0C8E0] font-serif p-3 rounded-lg bg-[#E8E4DF]/50 dark:bg-[#1E263D]/50 border border-[#1A1A1A]/10 dark:border-white/10">
                        {q.a}
                      </p>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-xs text-[#888888] dark:text-[#A0A8C0] text-center py-6 font-bold uppercase tracking-wider">
                  No comprehension questions for this chapter.
                </p>
              )}
            </div>
          )}

          {/* Ambient Sound Tab */}
          {activeTab === 'ambient' && (
            <div className="space-y-4 p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/15 dark:border-white/10 shadow-sm">
              <span className="text-[10px] font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase tracking-[0.2em] block">
                Background Soundscapes
              </span>
              <p className="text-xs text-[#555555] dark:text-[#A0A8C0]">
                Layer peaceful ambient noise under the narration for deep focus or bedtime sleep.
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { id: 'none', label: 'Off', icon: VolumeX },
                  { id: 'rain', label: 'Gentle Rain', icon: Volume2 },
                  { id: 'fire', label: 'Cozy Fireplace', icon: Sparkles },
                  { id: 'wind', label: 'Night Breeze', icon: SlidersHorizontal },
                  { id: 'lullaby', label: 'Zen Sleep Drone', icon: Moon },
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = ambientSound === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        const newSound = item.id as AmbientSoundType;
                        onSetAmbientSound(newSound);
                        ambientEngine.play(newSound);
                      }}
                      className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-bold uppercase tracking-wider active:scale-95 transition-all duration-200 ${
                        isSelected
                          ? 'bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#C5A059] dark:text-[#0D0F18] border-[#1A1A1A] dark:border-[#E8C16A]'
                          : 'bg-[#E8E4DF]/50 dark:bg-[#1E263D]/50 border-[#1A1A1A]/10 dark:border-white/10 text-[#555555] dark:text-[#A0A8C0] hover:border-[#1A1A1A]'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-[#C5A059] dark:text-[#E8C16A]" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {ambientSound !== 'none' && (
                <div className="mt-4 pt-3 border-t border-[#1A1A1A]/10 dark:border-white/10">
                  <div className="flex justify-between text-xs font-bold text-[#555555] dark:text-[#A0A8C0] mb-1 uppercase tracking-wider">
                    <span>Ambient Volume</span>
                    <span>{Math.round(ambientVolume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={ambientVolume}
                    onChange={(e) => {
                      const v = parseFloat(e.target.value);
                      onSetAmbientVolume(v);
                      ambientEngine.setVolume(v);
                    }}
                    className="w-full accent-[#C5A059] dark:accent-[#E8C16A]"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Sleep Timer Modal */}
      {showSleepModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A] dark:border-white/15 rounded-2xl p-6 max-w-sm w-full animate-fadeIn shadow-2xl">
            <span className="text-[10px] font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase tracking-[0.2em] block mb-1">
              Playback Duration
            </span>
            <h3 className="font-serif text-xl font-bold text-[#1A1A1A] dark:text-[#F7F5F2] mb-2 flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#C5A059] dark:text-[#E8C16A]" />
              <span>Sleep Timer</span>
            </h3>
            <p className="text-xs text-[#555555] dark:text-[#A0A8C0] mb-4">
              Automatically pause audio when time expires.
            </p>

            <div className="space-y-2 mb-6">
              {[15, 30, 45, 60].map((mins) => (
                <button
                  key={mins}
                  onClick={() => {
                    onSetSleepTimer(mins);
                    setShowSleepModal(false);
                  }}
                  className={`w-full text-left p-3 rounded-xl border text-xs font-bold uppercase tracking-wider active:scale-95 transition-all duration-200 ${
                    sleepTimerMinutes === mins
                      ? 'bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#C5A059] dark:text-[#0D0F18] border-[#1A1A1A] dark:border-[#E8C16A]'
                      : 'bg-[#E8E4DF]/50 dark:bg-[#1E263D]/50 text-[#1A1A1A] dark:text-[#F7F5F2] border-[#1A1A1A]/15 dark:border-white/10 hover:border-[#1A1A1A]'
                  }`}
                >
                  {mins} Minutes
                </button>
              ))}

              <button
                onClick={() => {
                  onSetSleepTimer(null);
                  setShowSleepModal(false);
                }}
                className="w-full text-left p-3 rounded-xl border border-red-200 dark:border-red-900 text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/30 text-xs font-bold uppercase tracking-wider hover:bg-red-100 active:scale-95 transition-all duration-200"
              >
                Turn Off Timer
              </button>
            </div>

            <button
              onClick={() => setShowSleepModal(false)}
              className="w-full py-2.5 rounded-xl bg-[#1A1A1A] dark:bg-[#E8C16A] text-xs font-bold uppercase tracking-wider text-[#F7F5F2] dark:text-[#0D0F18] active:scale-95 transition-all duration-200"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
