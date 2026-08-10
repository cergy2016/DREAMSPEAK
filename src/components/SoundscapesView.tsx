import React from 'react';
import { Headphones, Play, Pause } from 'lucide-react';
import { AmbientSoundType } from '../types';
import { ambientEngine } from '../services/ambientAudio';

interface SoundscapesViewProps {
  activeAmbient: AmbientSoundType;
  onSetAmbient: (type: AmbientSoundType) => void;
  ambientVolume: number;
  onSetVolume: (vol: number) => void;
}

export const SoundscapesView: React.FC<SoundscapesViewProps> = ({
  activeAmbient,
  onSetAmbient,
  ambientVolume,
  onSetVolume,
}) => {
  const soundscapes = [
    {
      id: 'rain',
      title: 'Gentle Rain on Leaves',
      desc: 'Soft steady rainfall filtering through forest leaves. Perfect for deep focus and bedtime calming.',
      emoji: '🌧️',
    },
    {
      id: 'fire',
      title: 'Cozy Fireplace Crackle',
      desc: 'Warm hearth with gentle wood pops and soft ambient warmth.',
      emoji: '🔥',
    },
    {
      id: 'wind',
      title: 'Night Breeze',
      desc: 'Cool evening wind whispering softly through countryside hills.',
      emoji: '🍃',
    },
    {
      id: 'lullaby',
      title: 'Zen Sleep Drone',
      desc: 'Deep warm harmonic sine waves that lull the mind into serene relaxation.',
      emoji: '🌙',
    },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-6 pb-32 animate-fadeIn space-y-6">
      <div className="border-b border-[#1A1A1A]/15 dark:border-white/15 pb-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#1A1A1A] dark:bg-[#1E263D] text-[#C5A059] dark:text-[#E8C16A] text-xs font-bold uppercase tracking-wider mb-2">
          <Headphones className="w-3.5 h-3.5" />
          <span>Acoustic Studio</span>
        </div>
        <h1 className="font-serif text-3xl font-bold text-[#1A1A1A] dark:text-[#F7F5F2]">Sleep & Ambient Soundscapes</h1>
        <p className="text-xs text-[#555555] dark:text-[#A0A8C0] mt-1">
          Combine peaceful natural soundscapes with your English story narration for deep relaxation.
        </p>
      </div>

      {/* Active Sound Bar */}
      <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#161B2E] border border-[#1A1A1A]/20 dark:border-white/10 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#C5A059] dark:text-[#0D0F18] flex items-center justify-center text-xl">
              {activeAmbient === 'none'
                ? '🔇'
                : soundscapes.find((s) => s.id === activeAmbient)?.emoji || '🎵'}
            </div>
            <div>
              <span className="text-[9px] text-[#C5A059] dark:text-[#E8C16A] uppercase tracking-[0.2em] font-bold block">
                CURRENT SOUND
              </span>
              <h3 className="font-serif text-base font-bold text-[#1A1A1A] dark:text-[#F7F5F2] capitalize">
                {activeAmbient === 'none' ? 'Soundscape Off' : activeAmbient}
              </h3>
            </div>
          </div>

          <button
            onClick={() => {
              if (activeAmbient === 'none') {
                onSetAmbient('rain');
                ambientEngine.play('rain');
              } else {
                onSetAmbient('none');
                ambientEngine.stop();
              }
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider active:scale-95 transition-all duration-200 border ${
              activeAmbient !== 'none'
                ? 'bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#F7F5F2] dark:text-[#0D0F18] border-[#1A1A1A] dark:border-[#E8C16A]'
                : 'bg-[#E8E4DF] dark:bg-[#1E263D] text-[#1A1A1A] dark:text-[#F7F5F2] border-[#1A1A1A]/15 dark:border-white/10 hover:border-[#1A1A1A]'
            }`}
          >
            {activeAmbient !== 'none' ? 'Turn Off' : 'Turn On'}
          </button>
        </div>

        {activeAmbient !== 'none' && (
          <div className="pt-3 border-t border-[#1A1A1A]/10 dark:border-white/10">
            <div className="flex justify-between text-xs font-bold text-[#555555] dark:text-[#A0A8C0] mb-1 uppercase tracking-wider">
              <span>Soundscape Volume</span>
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
                onSetVolume(v);
                ambientEngine.setVolume(v);
              }}
              className="w-full accent-[#C5A059] dark:accent-[#E8C16A]"
            />
          </div>
        )}
      </div>

      {/* Soundscape Options */}
      <div className="space-y-3">
        {soundscapes.map((s) => {
          const isPlaying = activeAmbient === s.id;
          return (
            <div
              key={s.id}
              onClick={() => {
                const next = isPlaying ? 'none' : (s.id as AmbientSoundType);
                onSetAmbient(next);
                ambientEngine.play(next);
              }}
              className={`p-5 rounded-2xl border bg-[#FFFFFF] dark:bg-[#161B2E] cursor-pointer active:scale-[0.99] transition-all duration-200 flex items-center justify-between gap-4 group shadow-sm ${
                isPlaying
                  ? 'border-[#1A1A1A] dark:border-[#E8C16A] ring-1 ring-[#1A1A1A] dark:ring-[#E8C16A]'
                  : 'border-[#1A1A1A]/15 dark:border-white/10 hover:border-[#1A1A1A] dark:hover:border-[#E8C16A]'
              }`}
            >
              <div className="flex items-center gap-4 min-w-0 flex-1">
                <div className="text-3xl group-hover:scale-110 transition-transform">{s.emoji}</div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-serif text-lg font-bold text-[#1A1A1A] dark:text-[#F7F5F2]">{s.title}</h4>
                  <p className="text-xs text-[#555555] dark:text-[#A0A8C0] leading-relaxed mt-0.5">{s.desc}</p>
                </div>
              </div>

              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105 active:scale-95 ${
                  isPlaying
                    ? 'bg-[#1A1A1A] dark:bg-[#E8C16A] text-[#C5A059] dark:text-[#0D0F18]'
                    : 'bg-[#E8E4DF] dark:bg-[#1E263D] text-[#1A1A1A] dark:text-[#F7F5F2] group-hover:bg-[#1A1A1A] dark:group-hover:bg-[#E8C16A] group-hover:text-[#F7F5F2] dark:group-hover:text-[#0D0F18]'
                }`}
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
