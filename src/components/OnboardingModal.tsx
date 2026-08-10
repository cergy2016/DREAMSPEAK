import React, { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, Check, Moon } from 'lucide-react';
import { OnboardingAnswers, StoryLevel } from '../types';

interface OnboardingModalProps {
  isOpen: boolean;
  onComplete: (answers: OnboardingAnswers) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onComplete }) => {
  const [step, setStep] = useState(1);
  const [level, setLevel] = useState<StoryLevel>('B1');
  const [goal, setGoal] = useState('Relaxation & Bedtime Listening');
  const [topics, setTopics] = useState<string[]>(['Classic Fiction', 'Horror & Mystery']);
  const [timeOfDay, setTimeOfDay] = useState('Bedtime (9 PM - 11 PM)');
  const [accent, setAccent] = useState('British English');

  if (!isOpen) return null;

  const handleNext = () => {
    if (step < 5) {
      setStep((prev) => prev + 1);
    } else {
      onComplete({
        level,
        goal,
        topics,
        timeOfDay,
        accent,
      });
    }
  };

  const handleBack = () => {
    if (step > 1) setStep((prev) => prev - 1);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#070B22]/95 backdrop-blur-2xl flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-[#11173A] border border-[#E8C16A]/30 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-6 relative overflow-hidden">
        {/* Step indicator progress bar */}
        <div className="flex gap-1.5 mb-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full flex-1 transition-all duration-300 ${
                i <= step ? 'bg-[#E8C16A]' : 'bg-white/10'
              }`}
            />
          ))}
        </div>

        {/* Step 1: English Level */}
        {step === 1 && (
          <div className="space-y-4 animate-fadeIn">
            <h2 className="font-serif text-3xl font-bold text-[#F5EBD8]">What is your English level?</h2>
            <p className="text-xs text-[#8A87A8]">We will adjust narration speed and story complexity.</p>

            <div className="space-y-2.5 pt-2">
              {[
                { id: 'A2', label: 'A2 · Elementary / Pre-Intermediate', desc: 'Gentle speed, simple clear structure.' },
                { id: 'B1', label: 'B1 · Intermediate', desc: 'Slower speed, accessible vocabulary.' },
                { id: 'B2', label: 'B2 · Upper-Intermediate', desc: 'Natural slow rate, literary expression.' },
                { id: 'C1', label: 'C1 · Advanced', desc: 'Rich vocabulary, authentic classic prose.' },
                { id: 'C2', label: 'C2 · Proficient / Native Mastery', desc: 'Mastery-level prose, intricate syntax & depth.' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setLevel(item.id as StoryLevel)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    level === item.id
                      ? 'bg-[#E8C16A]/15 border-[#E8C16A] text-[#F5EBD8]'
                      : 'bg-[#181F4A]/50 border-white/5 text-[#C5BFD9] hover:border-white/20'
                  }`}
                >
                  <div className="font-serif text-base font-bold">{item.label}</div>
                  <div className="text-xs text-[#8A87A8] mt-0.5">{item.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Goal */}
        {step === 2 && (
          <div className="space-y-4 animate-fadeIn">
            <h2 className="font-serif text-3xl font-bold text-[#F5EBD8]">Why are you learning English?</h2>
            <p className="text-xs text-[#8A87A8]">Select your main focus.</p>

            <div className="space-y-2.5 pt-2">
              {[
                'Relaxation & Bedtime Listening',
                'Vocabulary Expansion',
                'Accent Comprehension',
                'Literature & Story Enjoyment',
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => setGoal(item)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    goal === item
                      ? 'bg-[#E8C16A]/15 border-[#E8C16A] text-[#F5EBD8]'
                      : 'bg-[#181F4A]/50 border-white/5 text-[#C5BFD9] hover:border-white/20'
                  }`}
                >
                  <div className="text-sm font-semibold">{item}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Favorite Topics */}
        {step === 3 && (
          <div className="space-y-4 animate-fadeIn">
            <h2 className="font-serif text-3xl font-bold text-[#F5EBD8]">What stories do you love?</h2>
            <p className="text-xs text-[#8A87A8]">Select one or more topics.</p>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              {['Classic Fiction', 'Horror & Mystery', 'Fairy Tales', 'Drama'].map((cat) => {
                const isSelected = topics.includes(cat);
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      if (isSelected) setTopics(topics.filter((t) => t !== cat));
                      else setTopics([...topics, cat]);
                    }}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? 'bg-[#E8C16A]/15 border-[#E8C16A] text-[#F5EBD8]'
                        : 'bg-[#181F4A]/50 border-white/5 text-[#C5BFD9] hover:border-white/20'
                    }`}
                  >
                    <div className="text-sm font-semibold">{cat}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 4: When do you listen */}
        {step === 4 && (
          <div className="space-y-4 animate-fadeIn">
            <h2 className="font-serif text-3xl font-bold text-[#F5EBD8]">When do you usually listen?</h2>

            <div className="space-y-2.5 pt-2">
              {[
                'Bedtime (9 PM - 11 PM)',
                'Evening Unwind (6 PM - 8 PM)',
                'Morning Commute',
                'Anytime I need focus',
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => setTimeOfDay(item)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    timeOfDay === item
                      ? 'bg-[#E8C16A]/15 border-[#E8C16A] text-[#F5EBD8]'
                      : 'bg-[#181F4A]/50 border-white/5 text-[#C5BFD9] hover:border-white/20'
                  }`}
                >
                  <div className="text-sm font-semibold">{item}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 5: Accent Preference */}
        {step === 5 && (
          <div className="space-y-4 animate-fadeIn">
            <h2 className="font-serif text-3xl font-bold text-[#F5EBD8]">Which accent do you prefer?</h2>

            <div className="space-y-2.5 pt-2">
              {['British English', 'American English', 'Irish English', 'French-accented English'].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => setAccent(item)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all ${
                      accent === item
                        ? 'bg-[#E8C16A]/15 border-[#E8C16A] text-[#F5EBD8]'
                        : 'bg-[#181F4A]/50 border-white/5 text-[#C5BFD9] hover:border-white/20'
                    }`}
                  >
                    <div className="text-sm font-semibold">{item}</div>
                  </button>
                )
              )}
            </div>
          </div>
        )}

        {/* Footer buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          {step > 1 ? (
            <button
              onClick={handleBack}
              className="px-4 py-2.5 rounded-full bg-white/5 text-xs font-semibold text-[#C5BFD9] hover:text-white flex items-center gap-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          <button
            onClick={handleNext}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-[#F5DC8F] via-[#E8C16A] to-[#C9962E] text-[#1A1408] text-xs font-bold flex items-center gap-2 shadow-lg shadow-[#E8C16A]/20 hover:scale-105 transition-transform"
          >
            <span>{step === 5 ? 'See My Recommendation' : 'Continue'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
