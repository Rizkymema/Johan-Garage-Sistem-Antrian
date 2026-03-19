let activeAudioContext: AudioContext | null = null;
let speechStartTimeoutId: number | null = null;
let speechFailsafeTimeoutId: number | null = null;
let dismissTimeoutId: number | null = null;

export const stopActiveAnnouncement = () => {
  if (typeof window === "undefined") {
    return;
  }

  if (speechStartTimeoutId !== null) {
    window.clearTimeout(speechStartTimeoutId);
    speechStartTimeoutId = null;
  }

  if (speechFailsafeTimeoutId !== null) {
    window.clearTimeout(speechFailsafeTimeoutId);
    speechFailsafeTimeoutId = null;
  }

  if (dismissTimeoutId !== null) {
    window.clearTimeout(dismissTimeoutId);
    dismissTimeoutId = null;
  }

  window.speechSynthesis.cancel();

  if (activeAudioContext) {
    void activeAudioContext.close();
    activeAudioContext = null;
  }
};

export const playChimeAndSpeak = (
  announcementText: string,
  onEndAction: () => void,
) => {
  if (typeof window === "undefined") {
    return;
  }

  stopActiveAnnouncement();

  const AudioContextClass = window.AudioContext;
  if (!AudioContextClass) {
    return;
  }

  const context = new AudioContextClass();
  activeAudioContext = context;

  const playNote = (freq: number, startTime: number, duration: number) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = freq;

    oscillator.connect(gain);
    gain.connect(context.destination);

    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.15, startTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    oscillator.start(startTime);
    oscillator.stop(startTime + duration);
  };

  const now = context.currentTime;
  playNote(783.99, now, 0.8);
  playNote(1046.5, now + 0.8, 1.2);

  speechStartTimeoutId = window.setTimeout(() => {
    speechStartTimeoutId = null;
    const utterance = new SpeechSynthesisUtterance(announcementText);

    utterance.lang = "id-ID";
    utterance.rate = 0.85;
    utterance.pitch = 1;

    const voices = window.speechSynthesis.getVoices();
    const idVoice =
      voices.find(
        (voice) =>
          voice.lang === "id-ID" &&
          voice.name.toLowerCase().includes("natural"),
      ) || voices.find((voice) => voice.lang === "id-ID" || voice.lang === "id_ID");

    if (idVoice) {
      utterance.voice = idVoice;
    }

    utterance.onend = () => {
      if (speechFailsafeTimeoutId !== null) {
        window.clearTimeout(speechFailsafeTimeoutId);
        speechFailsafeTimeoutId = null;
      }

      dismissTimeoutId = window.setTimeout(() => {
        dismissTimeoutId = null;
        onEndAction();
      }, 2000);
    };

    speechFailsafeTimeoutId = window.setTimeout(() => {
      speechFailsafeTimeoutId = null;
      onEndAction();
    }, 15000);

    window.speechSynthesis.speak(utterance);

    void context.close();
    activeAudioContext = null;
  }, 1500);
};
