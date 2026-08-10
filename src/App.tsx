import React, { useState, useEffect, useRef } from 'react';
import { storiesData } from './data/stories';
import {
  Story,
  UserProgress,
  AmbientSoundType,
  OnboardingAnswers,
} from './types';
import { Starfield } from './components/Starfield';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { MiniPlayer } from './components/MiniPlayer';
import { PlayerOverlay } from './components/PlayerOverlay';
import { HomeView } from './components/HomeView';
import { LibraryView } from './components/LibraryView';
import { StoryDetailView } from './components/StoryDetailView';
import { SoundscapesView } from './components/SoundscapesView';
import { ProgressView } from './components/ProgressView';
import { SettingsView } from './components/SettingsView';
import { OnboardingModal } from './components/OnboardingModal';
import { ambientEngine } from './services/ambientAudio';
import { speechEngine } from './services/speechSynthesis';
import { getAudioFromDB, saveAudioToDB } from './services/db';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedStoryDetailId, setSelectedStoryDetailId] = useState<string | null>(null);

  // User Progress & Settings
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('dreamspeak_progress');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // ignore
      }
    }
    return {
      completedSections: {},
      completedStories: {},
      totalListeningSeconds: 29500, // ~8.2 hours default start
      lastListenDate: new Date().toISOString().split('T')[0],
      streakDays: 5,
      bookmarks: [],
      quizScores: {},
      userLevel: 'B1',
      userName: 'Elena',
      preferredAccent: 'British English',
    };
  });

  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    return localStorage.getItem('dreamspeak_onboarding_completed') !== 'true';
  });

  // Dark Mode State
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('dreamspeak_dark_mode') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('dreamspeak_dark_mode', String(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleToggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  // Audio Player State
  const [activeStoryId, setActiveStoryId] = useState<string>('monkeys-paw');
  const [currentSectionIndex, setCurrentSectionIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [useSpeechSynthesis, setUseSpeechSynthesis] = useState<boolean>(false);
  const [isPlayerOverlayOpen, setIsPlayerOverlayOpen] = useState<boolean>(false);

  // Custom IndexedDB Audio Blobs
  const [localAudioBlobs, setLocalAudioBlobs] = useState<Record<string, Blob>>({});

  // Ambient Sound State
  const [ambientSound, setAmbientSound] = useState<AmbientSoundType>('none');
  const [ambientVolume, setAmbientVolume] = useState<number>(0.4);

  // Sleep Timer State
  const [sleepTimerMinutes, setSleepTimerMinutes] = useState<number | null>(null);
  const [sleepTimerEndsAt, setSleepTimerEndsAt] = useState<number | null>(null);

  // HTML5 Audio Ref
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Save Progress to localStorage
  useEffect(() => {
    localStorage.setItem('dreamspeak_progress', JSON.stringify(progress));
  }, [progress]);

  // Load custom saved audio files from IndexedDB
  useEffect(() => {
    async function loadCustomFiles() {
      const blobs: Record<string, Blob> = {};
      const keys = [
        'chapter1', 'chapter2', 'chapter3', 'chapter4', 'chapter5',
        'intro', 'part1', 'part2', 'part3', 'part4', 'part5', 'part6', 'part7'
      ];
      for (const story of storiesData) {
        for (const k of keys) {
          const file = await getAudioFromDB(`${story.id}:${k}`);
          if (file) {
            blobs[`${story.id}:${k}`] = file;
          }
        }
      }
      setLocalAudioBlobs(blobs);
    }
    loadCustomFiles();
  }, []);

  // Sleep Timer Interval Check
  useEffect(() => {
    if (!sleepTimerEndsAt) return;
    const interval = setInterval(() => {
      if (Date.now() >= sleepTimerEndsAt) {
        if (audioRef.current) audioRef.current.pause();
        speechEngine.stop();
        ambientEngine.stop();
        setIsPlaying(false);
        setSleepTimerMinutes(null);
        setSleepTimerEndsAt(null);
        setAmbientSound('none');
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [sleepTimerEndsAt]);

  const activeStory = storiesData.find((s) => s.id === activeStoryId) || storiesData[0];
  const activeSection = activeStory.sections[currentSectionIndex] || activeStory.sections[0];

  // Resolve audio URL for current story section
  const getAudioSource = () => {
    const key = `${activeStory.id}:${activeSection.audioKey}`;
    if (localAudioBlobs[key]) {
      return URL.createObjectURL(localAudioBlobs[key]);
    }
    return '';
  };

  const hasLocalAudio = Boolean(localAudioBlobs[`${activeStory.id}:${activeSection.audioKey}`]);

  // Setup HTML5 Audio element
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }
    const audio = audioRef.current;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime || 0);
      setProgress((prev) => ({
        ...prev,
        totalListeningSeconds: prev.totalListeningSeconds + 1,
      }));
    };

    const handleEnded = () => {
      setIsPlaying(false);
      // Mark section complete
      const secKey = `${activeStory.id}:${activeSection.id}`;
      setProgress((prev) => ({
        ...prev,
        completedSections: { ...prev.completedSections, [secKey]: true },
      }));
    };

    const handleError = () => {
      // Fall back to Speech Synthesis
      setUseSpeechSynthesis(true);
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, [activeStory.id, activeSection.id]);

  // Sync Audio Track or Speech Synthesis when story/section/play state changes
  useEffect(() => {
    const src = getAudioSource();

    if (!src) {
      // No custom audio blob, default to high quality TTS speech engine
      setUseSpeechSynthesis(true);
    } else {
      setUseSpeechSynthesis(false);
    }
  }, [activeStoryId, currentSectionIndex, localAudioBlobs]);

  // Effect to manage Speech Engine narration playback
  useEffect(() => {
    if (!useSpeechSynthesis) return;

    // Calculate synthetic duration based on transcript sentence count (~4.5s per sentence)
    const sentences = activeSection.transcript || [];
    const estimatedDuration = Math.max(20, sentences.length * 4.5);
    setDuration(estimatedDuration);

    if (isPlaying) {
      const accent = progress.preferredAccent || 'British English';
      speechEngine.speakSentences(
        sentences,
        0,
        accent,
        (sIdx) => {
          if (sentences.length > 0) {
            setCurrentTime((sIdx / sentences.length) * estimatedDuration);
          }
        },
        () => {
          setIsPlaying(false);
          setCurrentTime(estimatedDuration);
          const secKey = `${activeStory.id}:${activeSection.id}`;
          setProgress((prev) => ({
            ...prev,
            completedSections: { ...prev.completedSections, [secKey]: true },
          }));
        }
      );
    } else {
      speechEngine.stop();
    }
  }, [activeStoryId, currentSectionIndex, useSpeechSynthesis, isPlaying]);

  // Handle standard HTML5 audio playback when custom file exists
  useEffect(() => {
    if (useSpeechSynthesis) return;

    const audio = audioRef.current;
    if (!audio) return;

    const src = getAudioSource();
    if (!src) return;

    audio.pause();
    audio.src = src;
    audio.playbackRate = playbackSpeed;
    setCurrentTime(0);

    if (isPlaying) {
      audio.play().catch(() => {
        setUseSpeechSynthesis(true);
      });
    }
  }, [activeStoryId, currentSectionIndex, useSpeechSynthesis]);

  // Toggle Play/Pause
  const handleTogglePlay = () => {
    if (useSpeechSynthesis) {
      if (isPlaying) {
        speechEngine.pause();
        setIsPlaying(false);
      } else {
        setIsPlaying(true);
      }
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setUseSpeechSynthesis(true);
          setIsPlaying(true);
        });
    }
  };

  // Seek handler
  const handleSeek = (seconds: number) => {
    setCurrentTime(seconds);
    if (audioRef.current && !useSpeechSynthesis) {
      audioRef.current.currentTime = seconds;
    } else if (useSpeechSynthesis && activeSection.transcript?.length) {
      // Seek sentence in Speech Synthesis
      const totalSentences = activeSection.transcript.length;
      const targetSentenceIndex = Math.min(
        totalSentences - 1,
        Math.max(0, Math.floor((seconds / (duration || 1)) * totalSentences))
      );
      if (isPlaying) {
        speechEngine.speakSentences(
          activeSection.transcript,
          targetSentenceIndex,
          progress.preferredAccent || 'British English',
          (sIdx) => {
            setCurrentTime((sIdx / totalSentences) * (duration || 1));
          },
          () => setIsPlaying(false)
        );
      }
    }
  };

  // Playback Speed
  const handleSetSpeed = (sp: number) => {
    setPlaybackSpeed(sp);
    if (audioRef.current) audioRef.current.playbackRate = sp;
    speechEngine.setRate(sp);
  };

  // Sleep Timer Setter
  const handleSetSleepTimer = (mins: number | null) => {
    setSleepTimerMinutes(mins);
    if (mins) {
      setSleepTimerEndsAt(Date.now() + mins * 60 * 1000);
    } else {
      setSleepTimerEndsAt(null);
    }
  };

  // Upload Custom Audio Files
  const handleFileUpload = async (files: FileList) => {
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const name = file.name.toLowerCase();

      let targetStoryId = activeStoryId;
      if (name.includes('selfish') || name.includes('giant')) targetStoryId = 'selfish-giant';
      else if (name.includes('magi')) targetStoryId = 'magi';
      else if (name.includes('necklace')) targetStoryId = 'necklace';
      else if (name.includes('match') || name.includes('girl')) targetStoryId = 'match-girl';
      else if (name.includes('hour')) targetStoryId = 'story-of-an-hour';
      else if (name.includes('open') || name.includes('window')) targetStoryId = 'open-window';
      else if (name.includes('dead')) targetStoryId = 'dead';
      else if (name.includes('monkeys') || name.includes('paw')) targetStoryId = 'monkeys-paw';

      let chapterKey = 'chapter1';
      if (name.includes('2')) chapterKey = 'chapter2';
      else if (name.includes('3')) chapterKey = 'chapter3';
      else if (name.includes('4')) chapterKey = 'chapter4';
      else if (name.includes('5')) chapterKey = 'chapter5';
      else if (name.includes('intro')) chapterKey = 'intro';
      else if (name.includes('part1')) chapterKey = 'part1';
      else if (name.includes('part2')) chapterKey = 'part2';
      else if (name.includes('part3')) chapterKey = 'part3';
      else if (name.includes('part4')) chapterKey = 'part4';
      else if (name.includes('part5')) chapterKey = 'part5';

      await saveAudioToDB(`${targetStoryId}:${chapterKey}`, file);
      setLocalAudioBlobs((prev) => ({
        ...prev,
        [`${targetStoryId}:${chapterKey}`]: file,
      }));
    }
    setUseSpeechSynthesis(false);
  };

  // Select a story to listen to
  const handleSelectStory = (id: string, chapterIndex: number = 0) => {
    setActiveStoryId(id);
    setCurrentSectionIndex(chapterIndex);
    setIsPlayerOverlayOpen(true);
    setIsPlaying(true);
  };

  // Onboarding Complete
  const handleOnboardingComplete = (answers: OnboardingAnswers) => {
    setProgress((prev) => ({
      ...prev,
      userLevel: answers.level,
      preferredAccent: answers.accent,
    }));
    localStorage.setItem('dreamspeak_onboarding_completed', 'true');
    setShowOnboarding(false);
  };

  const hasCustomAudio = !!localAudioBlobs[`${activeStory.id}:${activeSection.audioKey}`];

  return (
    <div
      className={`min-h-screen ${
        isDarkMode ? 'dark bg-[#0D0F18] text-[#F7F5F2]' : 'bg-[#F7F5F2] text-[#1A1A1A]'
      } font-sans antialiased relative overflow-x-hidden transition-colors duration-300 selection:bg-[#C5A059]/30`}
    >
      <Starfield />

      {/* Header */}
      <Header
        progress={progress}
        activeAmbient={ambientSound}
        isDarkMode={isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
        onOpenAmbient={() => setActiveTab('soundscapes')}
        onOpenSettings={() => setActiveTab('settings')}
        onSearchClick={() => setActiveTab('library')}
      />

      {/* Main Screen Router */}
      <main className="relative z-10">
        {selectedStoryDetailId ? (
          <StoryDetailView
            story={
              storiesData.find((s) => s.id === selectedStoryDetailId) || storiesData[0]
            }
            onBack={() => setSelectedStoryDetailId(null)}
            onSelectStory={(id, chIdx) => {
              setSelectedStoryDetailId(null);
              handleSelectStory(id, chIdx);
            }}
            completedSections={progress.completedSections}
          />
        ) : (
          <>
            {activeTab === 'home' && (
              <HomeView
                stories={storiesData}
                progress={progress}
                onSelectStory={handleSelectStory}
                onOpenStoryDetail={(id) => setSelectedStoryDetailId(id)}
                onNavigateToTab={(tab) => setActiveTab(tab)}
                onQuickAmbient={(type) => {
                  setAmbientSound(type);
                  ambientEngine.play(type);
                }}
              />
            )}

            {activeTab === 'library' && (
              <LibraryView
                stories={storiesData}
                onOpenStoryDetail={(id) => setSelectedStoryDetailId(id)}
                onSelectStory={handleSelectStory}
              />
            )}

            {activeTab === 'soundscapes' && (
              <SoundscapesView
                activeAmbient={ambientSound}
                onSetAmbient={setAmbientSound}
                ambientVolume={ambientVolume}
                onSetVolume={setAmbientVolume}
              />
            )}

            {activeTab === 'progress' && (
              <ProgressView progress={progress} stories={storiesData} />
            )}

            {activeTab === 'settings' && (
              <SettingsView
                progress={progress}
                isDarkMode={isDarkMode}
                onToggleDarkMode={handleToggleDarkMode}
                onUpdateProgress={(updated) => setProgress((p) => ({ ...p, ...updated }))}
                onResetProgress={() => {
                  localStorage.removeItem('dreamspeak_progress');
                  window.location.reload();
                }}
                onClearAudioCache={() => {
                  indexedDB.deleteDatabase('DreamSpeakAudioDB');
                  setLocalAudioBlobs({});
                }}
              />
            )}
          </>
        )}
      </main>

      {/* Mini Player */}
      {!isPlayerOverlayOpen && (
        <MiniPlayer
          story={activeStory}
          currentSection={activeSection}
          isPlaying={isPlaying}
          onTogglePlay={handleTogglePlay}
          onExpand={() => setIsPlayerOverlayOpen(true)}
          progressPercent={duration > 0 ? (currentTime / duration) * 100 : 0}
        />
      )}

      {/* Full-screen Player Overlay */}
      <PlayerOverlay
        isOpen={isPlayerOverlayOpen}
        onClose={() => setIsPlayerOverlayOpen(false)}
        story={activeStory}
        currentSectionIndex={currentSectionIndex}
        onSelectSection={(idx) => setCurrentSectionIndex(idx)}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        currentTime={currentTime}
        duration={duration}
        onSeek={handleSeek}
        speed={playbackSpeed}
        onSetSpeed={handleSetSpeed}
        useSpeechSynthesis={useSpeechSynthesis}
        onToggleSpeechSynthesis={() => {
          setUseSpeechSynthesis((prev) => !prev);
          if (isPlaying) {
            audioRef.current?.pause();
            speechEngine.stop();
            setIsPlaying(false);
          }
        }}
        ambientSound={ambientSound}
        onSetAmbientSound={setAmbientSound}
        ambientVolume={ambientVolume}
        onSetAmbientVolume={setAmbientVolume}
        sleepTimerMinutes={sleepTimerMinutes}
        onSetSleepTimer={handleSetSleepTimer}
        completedSections={progress.completedSections}
        onFileUpload={handleFileUpload}
        hasCustomAudio={hasCustomAudio}
      />

      {/* Fixed Bottom Nav Bar */}
      <BottomNav
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setSelectedStoryDetailId(null);
          setActiveTab(tab);
        }}
        hasActivePlayer={!isPlayerOverlayOpen}
      />

      {/* First time Onboarding Questionnaire */}
      <OnboardingModal isOpen={showOnboarding} onComplete={handleOnboardingComplete} />
    </div>
  );
}
