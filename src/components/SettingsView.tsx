import React, { useState } from 'react';
import { User, Sparkles, Globe, Trash2, RefreshCw, Check, Moon, Sun } from 'lucide-react';
import { UserProgress, StoryLevel } from '../types';
import { speechEngine } from '../services/speechSynthesis';

interface SettingsViewProps {
  progress: UserProgress;
  isDarkMode?: boolean;
  onToggleDarkMode?: () => void;
  onUpdateProgress: (updated: Partial<UserProgress>) => void;
  onResetProgress: () => void;
  onClearAudioCache: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  progress,
  isDarkMode = false,
  onToggleDarkMode,
  onUpdateProgress,
  onResetProgress,
  onClearAudioCache,
}) => {
  const [userName, setUserName] = useState(progress.userName || 'Elena');
  const [userLevel, setUserLevel] = useState<StoryLevel>(progress.userLevel || 'B1');
  const [preferredAccent, setPreferredAccent] = useState(progress.preferredAccent || 'British English');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const levels: StoryLevel[] = ['A2', 'B1', 'B2', 'C1', 'C2'];
  const accents = ['British English', 'American English', 'Irish English', 'French-accented English'];

  const handleSave = () => {
    onUpdateProgress({
      userName,
      userLevel,
      preferredAccent,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 pt-6 pb-32 animate-fadeIn space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-[#1A1A1A] dark:text-[#F7F5F2]">Settings & Profile</h1>
        <p className="text-xs text-[#555555] dark:text-[#A0A8C0] mt-1">Customize your learning level, appearance theme, and audio preferences.</p>
      </div>

      {/* Appearance & Dark Mode Toggle Section */}
      <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/15 dark:border-white/10 shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#C5A059] dark:text-[#0D0F18] flex items-center justify-center shadow-sm">
            {isDarkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-[#C5A059]" />}
          </div>
          <div>
            <h3 className="font-serif text-base font-bold text-[#1A1A1A] dark:text-[#F7F5F2]">
              {isDarkMode ? 'Dark Theme (Midnight Gold)' : 'Light Theme (Warm Gazette)'}
            </h3>
            <p className="text-xs text-[#555555] dark:text-[#A0A8C0]">
              Toggle color scheme for day or nighttime reading
            </p>
          </div>
        </div>

        {onToggleDarkMode && (
          <button
            onClick={onToggleDarkMode}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border active:scale-95 transition-all duration-200 shadow-sm ${
              isDarkMode
                ? 'bg-[#E8C16A] text-[#0D0F18] border-[#E8C16A]'
                : 'bg-[#1A1A1A] text-[#F7F5F2] border-[#1A1A1A]'
            }`}
          >
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        )}
      </div>

      {/* User Card */}
      <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/15 dark:border-white/10 shadow-sm flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#C5A059] dark:text-[#0D0F18] font-serif font-bold text-xl flex items-center justify-center flex-shrink-0 shadow-sm">
          {userName.charAt(0).toUpperCase()}
        </div>
        <div>
          <h3 className="font-serif text-xl font-bold text-[#1A1A1A] dark:text-[#F7F5F2]">{userName}</h3>
          <p className="text-xs text-[#555555] dark:text-[#A0A8C0]">Level {userLevel} · {preferredAccent}</p>
        </div>
      </div>

      {/* Voice & Narrator Studio Settings */}
      <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/15 dark:border-white/10 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-[#C5A059] dark:text-[#E8C16A]" />
            <h3 className="font-serif text-base font-bold text-[#1A1A1A] dark:text-[#F7F5F2]">
              Narrator Voice & Speech Engine
            </h3>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#C5A059]/20 text-[#C5A059] dark:text-[#E8C16A]">
            HD Audio
          </span>
        </div>

        <div>
          <label className="text-xs font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase tracking-wider block mb-1.5">
            Select Narrator Voice
          </label>
          <select
            value={speechEngine.getSelectedVoiceURI() || ''}
            onChange={(e) => {
              speechEngine.setPreferredVoice(e.target.value);
              speechEngine.previewVoice(e.target.value);
            }}
            className="w-full bg-[#F7F5F2] dark:bg-[#1E263D] border border-[#1A1A1A]/15 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A1A] dark:text-[#F7F5F2] outline-none focus:border-[#C5A059] dark:focus:border-[#E8C16A] transition-colors"
          >
            <option value="">✨ Auto-Select Best Natural Voice ({preferredAccent})</option>
            {speechEngine.getVoiceList().map((v) => (
              <option key={v.uri} value={v.uri}>
                [{v.badge}] {v.name} ({v.lang})
              </option>
            ))}
          </select>
        </div>

        {/* Pitch Slider */}
        <div>
          <div className="flex justify-between items-center text-xs font-bold text-[#555555] dark:text-[#A0A8C0] mb-1">
            <span className="uppercase tracking-wider">Voice Tone / Pitch</span>
            <span>{speechEngine.getPitch().toFixed(2)}x ({speechEngine.getPitch() < 0.95 ? 'Warm Deep' : speechEngine.getPitch() > 1.05 ? 'High Bright' : 'Balanced'})</span>
          </div>
          <input
            type="range"
            min="0.7"
            max="1.3"
            step="0.05"
            value={speechEngine.getPitch()}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              speechEngine.setPitch(val);
            }}
            className="w-full accent-[#C5A059] dark:accent-[#E8C16A]"
          />
        </div>

        {/* Speed Slider */}
        <div>
          <div className="flex justify-between items-center text-xs font-bold text-[#555555] dark:text-[#A0A8C0] mb-1">
            <span className="uppercase tracking-wider">Narration Speed</span>
            <span>{speechEngine.getRate().toFixed(2)}x</span>
          </div>
          <input
            type="range"
            min="0.75"
            max="1.5"
            step="0.05"
            value={speechEngine.getRate()}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              speechEngine.setRate(val);
            }}
            className="w-full accent-[#C5A059] dark:accent-[#E8C16A]"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            speechEngine.previewVoice(
              speechEngine.getSelectedVoiceURI() || undefined,
              `Hello ${userName}, welcome to DreamSpeak. This is how your narrator voice sounds for English storytelling.`
            );
          }}
          className="w-full py-2.5 rounded-xl bg-[#E8E4DF] dark:bg-[#1E263D] hover:bg-[#C5A059] hover:text-[#1A1A1A] text-[#1A1A1A] dark:text-[#F7F5F2] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-[#1A1A1A]/10 dark:border-white/10 active:scale-98 transition-all duration-200"
        >
          <span>🔊 Preview Narrator Voice</span>
        </button>
      </div>

      {/* Profile Form */}
      <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/15 dark:border-white/10 shadow-sm space-y-4">
        <div>
          <label className="text-xs font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase tracking-wider block mb-1.5">
            Your Name
          </label>
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="w-full bg-[#F7F5F2] dark:bg-[#1E263D] border border-[#1A1A1A]/15 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A1A] dark:text-[#F7F5F2] outline-none focus:border-[#C5A059] dark:focus:border-[#E8C16A] transition-colors"
          />
        </div>

        <div>
          <label className="text-xs font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase tracking-wider block mb-1.5">
            Target English Level
          </label>
          <div className="grid grid-cols-5 gap-1.5">
            {levels.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setUserLevel(lvl)}
                className={`py-2.5 rounded-xl border text-xs font-bold active:scale-95 transition-all duration-200 ${
                  userLevel === lvl
                    ? 'bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#C5A059] dark:text-[#0D0F18] border-[#1A1A1A] dark:border-[#E8C16A] shadow-sm'
                    : 'bg-[#E8E4DF] dark:bg-[#1E263D] text-[#555555] dark:text-[#A0A8C0] border-[#1A1A1A]/10 dark:border-white/10 hover:border-[#1A1A1A]'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-[#C5A059] dark:text-[#E8C16A] uppercase tracking-wider block mb-1.5">
            Preferred Accent
          </label>
          <select
            value={preferredAccent}
            onChange={(e) => setPreferredAccent(e.target.value)}
            className="w-full bg-[#F7F5F2] dark:bg-[#1E263D] border border-[#1A1A1A]/15 dark:border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A1A] dark:text-[#F7F5F2] outline-none focus:border-[#C5A059] dark:focus:border-[#E8C16A] transition-colors"
          >
            {accents.map((acc) => (
              <option key={acc} value={acc}>
                {acc}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleSave}
          className="w-full py-3 rounded-xl bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#C5A059] dark:text-[#0D0F18] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md active:scale-98 transition-all duration-200 hover:bg-[#C5A059] hover:text-[#1A1A1A] dark:hover:bg-[#F5DC8F]"
        >
          {savedSuccess ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
          <span>{savedSuccess ? 'Saved Preferences!' : 'Save Changes'}</span>
        </button>
      </div>

      {/* Storage & Reset */}
      <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/15 dark:border-white/10 shadow-sm space-y-3">
        <h3 className="text-xs font-bold text-[#888888] dark:text-[#A0A8C0] uppercase tracking-wider">
          Storage & Data Management
        </h3>

        <button
          onClick={onClearAudioCache}
          className="w-full py-2.5 px-3 rounded-xl bg-[#E8E4DF]/60 dark:bg-[#1E263D] hover:bg-[#E8E4DF] text-[#1A1A1A] dark:text-[#F7F5F2] text-xs font-bold border border-[#1A1A1A]/10 dark:border-white/10 flex items-center justify-between active:scale-98 transition-all duration-200"
        >
          <span className="flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-[#C5A059]" />
            <span>Clear Saved Local Audio Files</span>
          </span>
          <span className="text-[10px] text-[#888888] uppercase tracking-wider">IndexedDB</span>
        </button>

        <button
          onClick={onResetProgress}
          className="w-full py-2.5 px-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-700 dark:text-red-400 text-xs font-bold border border-red-500/20 flex items-center justify-between active:scale-98 transition-all duration-200"
        >
          <span className="flex items-center gap-2">
            <Trash2 className="w-4 h-4" />
            <span>Reset Listening Progress & Streaks</span>
          </span>
          <span className="text-[10px] text-red-700 dark:text-red-400 uppercase tracking-wider">Reset</span>
        </button>
      </div>
    </div>
  );
};

