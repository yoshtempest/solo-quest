/** Efeitos sintetizados na hora: nada para baixar e funcionam offline. */

type Tone = {
  type: OscillatorType;
  from: number;
  to: number;
  /** segundos */
  start?: number;
  duration: number;
  volume?: number;
};

let context: AudioContext | null = null;

function isMuted() {
  return localStorage.getItem("soloquest:muted") === "true";
}

function fadeOut(audio: AudioContext, volume: number, start: number, duration: number) {
  const gain = audio.createGain();
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
  gain.connect(audio.destination);
  return gain;
}

function tone(audio: AudioContext, { type, from, to, start = 0, duration, volume = 0.25 }: Tone) {
  const begin = audio.currentTime + start;
  const oscillator = audio.createOscillator();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(from, begin);
  oscillator.frequency.exponentialRampToValueAtTime(to, begin + duration);
  oscillator.connect(fadeOut(audio, volume, begin, duration));
  oscillator.start(begin);
  oscillator.stop(begin + duration);
}

// ruído filtrado: o "corte" do golpe
function slash(audio: AudioContext, duration: number, frequency: number, volume = 0.5) {
  const buffer = audio.createBuffer(1, audio.sampleRate * duration, audio.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

  const source = audio.createBufferSource();
  source.buffer = buffer;
  const filter = audio.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = frequency;
  source.connect(filter);
  filter.connect(fadeOut(audio, volume, audio.currentTime, duration));
  source.start();
}

const SOUNDS = {
  hit(audio: AudioContext) {
    slash(audio, 0.18, 1800);
    tone(audio, { type: "square", from: 180, to: 50, duration: 0.2 });
  },
  crit(audio: AudioContext) {
    slash(audio, 0.3, 3200, 0.7);
    tone(audio, { type: "sawtooth", from: 320, to: 45, duration: 0.35 });
    tone(audio, { type: "triangle", from: 900, to: 1500, start: 0.05, duration: 0.2, volume: 0.15 });
  },
  victory(audio: AudioContext) {
    slash(audio, 0.35, 1200, 0.7);
    tone(audio, { type: "sawtooth", from: 220, to: 35, duration: 0.6 });
    [392, 523, 659, 784].forEach((note, index) =>
      tone(audio, { type: "triangle", from: note, to: note, start: 0.35 + index * 0.13, duration: 0.3 })
    );
  },
  /** Fim do descanso: dois toques curtos. */
  rest(audio: AudioContext) {
    [660, 880].forEach((note, index) =>
      tone(audio, { type: "triangle", from: note, to: note, start: index * 0.22, duration: 0.25, volume: 0.4 })
    );
  },
  defeat(audio: AudioContext) {
    slash(audio, 0.18, 1800);
    tone(audio, { type: "sawtooth", from: 200, to: 40, start: 0.15, duration: 0.9 });
  },
};

export function playSound(name: keyof typeof SOUNDS) {
  if (isMuted()) return;
  try {
    context ??= new AudioContext();
    void context.resume();
    SOUNDS[name](context);
  } catch {
    // sem suporte a áudio: o jogo segue em silêncio
  }
}
