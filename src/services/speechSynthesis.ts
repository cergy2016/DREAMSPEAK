class SpeechEngine {
  private synth: SpeechSynthesis | null = typeof window !== 'undefined' ? window.speechSynthesis : null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private isSpeaking: boolean = false;
  private isPaused: boolean = false;
  private rate: number = 0.92; // Slightly relaxed pace for soothing storytelling
  private pitch: number = 0.98; // Warm, natural storytelling pitch
  private selectedVoiceURI: string | null = null;
  private sentenceTimeout: any = null;
  private cachedVoices: SpeechSynthesisVoice[] = [];

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
      this.initVoices();
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => this.initVoices();
      }
    }

    // Load persisted voice preferences
    if (typeof localStorage !== 'undefined') {
      const savedVoice = localStorage.getItem('dreamspeak_preferred_voice');
      if (savedVoice) this.selectedVoiceURI = savedVoice;

      const savedPitch = localStorage.getItem('dreamspeak_preferred_pitch');
      if (savedPitch) this.pitch = parseFloat(savedPitch) || 0.98;

      const savedRate = localStorage.getItem('dreamspeak_preferred_rate');
      if (savedRate) this.rate = parseFloat(savedRate) || 0.92;
    }
  }

  private initVoices() {
    if (!this.synth) return;
    this.cachedVoices = this.synth.getVoices().filter((v) => v.lang.startsWith('en'));
  }

  public getVoices(): SpeechSynthesisVoice[] {
    if (!this.synth) return [];
    if (this.cachedVoices.length === 0) {
      this.cachedVoices = this.synth.getVoices().filter((v) => v.lang.startsWith('en'));
    }
    return this.cachedVoices;
  }

  public getVoiceList(): Array<{
    uri: string;
    name: string;
    lang: string;
    badge: string;
  }> {
    const voices = this.getVoices();
    return voices.map((v) => {
      let badge = 'Standard';
      const lower = v.name.toLowerCase();
      if (lower.includes('natural') || lower.includes('online')) badge = 'Natural AI';
      else if (lower.includes('google')) badge = 'Google HD';
      else if (lower.includes('enhanced') || lower.includes('premium')) badge = 'Studio HD';

      return {
        uri: v.voiceURI,
        name: v.name.replace(/Microsoft |Google |Apple /g, ''),
        lang: v.lang,
        badge,
      };
    });
  }

  public setPreferredVoice(voiceURI: string) {
    this.selectedVoiceURI = voiceURI;
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('dreamspeak_preferred_voice', voiceURI);
    }
  }

  public getSelectedVoiceURI(): string | null {
    return this.selectedVoiceURI;
  }

  public setRate(r: number) {
    this.rate = Math.max(0.5, Math.min(2.0, r));
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('dreamspeak_preferred_rate', String(this.rate));
    }
  }

  public getRate(): number {
    return this.rate;
  }

  public setPitch(p: number) {
    this.pitch = Math.max(0.6, Math.min(1.4, p));
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('dreamspeak_preferred_pitch', String(this.pitch));
    }
  }

  public getPitch(): number {
    return this.pitch;
  }

  /**
   * Score and pick the best, most human-sounding voice
   */
  public getBestVoice(preferredAccent: string = 'en-GB'): SpeechSynthesisVoice | null {
    const voices = this.getVoices();
    if (voices.length === 0) return null;

    // If user explicitly picked a voice URI, try to find it
    if (this.selectedVoiceURI) {
      const explicit = voices.find((v) => v.voiceURI === this.selectedVoiceURI);
      if (explicit) return explicit;
    }

    // Score voices by quality heuristic
    const scored = voices.map((v) => {
      let score = 0;
      const nameLower = v.name.toLowerCase();
      const langLower = v.lang.toLowerCase();

      // Highest priority: Natural / Online / Neural voices
      if (nameLower.includes('natural') || nameLower.includes('online')) score += 100;
      else if (nameLower.includes('google')) score += 80;
      else if (nameLower.includes('enhanced') || nameLower.includes('premium') || nameLower.includes('studio')) score += 70;

      // Accent match bonus
      if (preferredAccent.toLowerCase().includes('british') || preferredAccent.includes('GB')) {
        if (langLower.includes('gb') || nameLower.includes('uk') || nameLower.includes('british')) score += 35;
      } else if (preferredAccent.toLowerCase().includes('american') || preferredAccent.includes('US')) {
        if (langLower.includes('us') || nameLower.includes('american')) score += 35;
      }

      // Premium OS voices
      if (
        nameLower.includes('samantha') ||
        nameLower.includes('daniel') ||
        nameLower.includes('serena') ||
        nameLower.includes('karen') ||
        nameLower.includes('fiona') ||
        nameLower.includes('ava') ||
        nameLower.includes('oliver') ||
        nameLower.includes('jenny') ||
        nameLower.includes('guy') ||
        nameLower.includes('sonia')
      ) {
        score += 40;
      }

      // Down-rank robotic/legacy voices
      if (nameLower.includes('espeak') || nameLower.includes('desktop')) {
        score -= 50;
      }

      return { voice: v, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored[0]?.voice || voices[0];
  }

  /**
   * Speaks a sequence of sentences with gentle breath pauses between sentences
   */
  public speakSentences(
    sentences: string[],
    startIndex: number = 0,
    preferredVoiceLang: string = 'en-GB',
    onSentenceStart?: (index: number) => void,
    onComplete?: () => void
  ) {
    this.stop();
    if (!this.synth || sentences.length === 0) return;

    let index = startIndex;

    const speakNext = () => {
      if (!this.synth || index >= sentences.length || !this.isSpeaking) {
        this.isSpeaking = false;
        this.isPaused = false;
        if (onComplete) onComplete();
        return;
      }

      if (onSentenceStart) onSentenceStart(index);

      const text = sentences[index];
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = this.rate;
      utterance.pitch = this.pitch;

      const voice = this.getBestVoice(preferredVoiceLang);
      if (voice) utterance.voice = voice;

      utterance.onend = () => {
        index++;
        if (index < sentences.length && this.isSpeaking) {
          // Add a soft 250ms natural breath pause between sentences
          this.sentenceTimeout = setTimeout(() => {
            speakNext();
          }, 250);
        } else {
          speakNext();
        }
      };

      utterance.onerror = (e) => {
        console.warn('SpeechSynthesis utterance error:', e);
        index++;
        speakNext();
      };

      this.currentUtterance = utterance;
      this.synth.speak(utterance);
    };

    this.isSpeaking = true;
    this.isPaused = false;
    speakNext();
  }

  /**
   * Quick preview test for testing narrator voices
   */
  public previewVoice(voiceURI?: string, sampleText: string = 'Welcome to DreamSpeak. Let us read a peaceful English story together.') {
    this.stop();
    if (!this.synth) return;

    const utterance = new SpeechSynthesisUtterance(sampleText);
    utterance.rate = this.rate;
    utterance.pitch = this.pitch;

    const voices = this.getVoices();
    const voice = voiceURI ? voices.find((v) => v.voiceURI === voiceURI) : this.getBestVoice('en-GB');
    if (voice) utterance.voice = voice;

    this.isSpeaking = true;
    utterance.onend = () => {
      this.isSpeaking = false;
    };
    this.synth.speak(utterance);
  }

  public pause() {
    if (this.synth && this.isSpeaking) {
      this.synth.pause();
      this.isPaused = true;
    }
  }

  public resume() {
    if (this.synth && this.synth.paused) {
      this.synth.resume();
      this.isPaused = false;
    }
  }

  public stop() {
    this.isSpeaking = false;
    this.isPaused = false;
    if (this.sentenceTimeout) {
      clearTimeout(this.sentenceTimeout);
      this.sentenceTimeout = null;
    }
    if (this.synth) {
      this.synth.cancel();
    }
  }

  public getIsSpeaking(): boolean {
    return this.isSpeaking;
  }
}

export const speechEngine = new SpeechEngine();
