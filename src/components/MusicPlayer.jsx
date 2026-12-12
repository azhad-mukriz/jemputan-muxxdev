import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Disc3, Music, Pause, Play } from 'lucide-react';

const DEFAULT_AUDIO_SRC = '/audio/satu-shaf-dibelakangku.mp3';
const DEFAULT_SONG_TITLE = 'Satu Shaf Dibelakangku';

/**
 * Gentle, romantic Web Audio API acoustic piano/music-box fallback synthesizer.
 * Plays automatically ONLY if /audio/satu-shaf-dibelakangku.mp3 is not yet uploaded
 * so guests still hear warm wedding music with zero 404 errors.
 */
function createRomanticSynth() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  const ctx = new AudioCtx();
  const master = ctx.createGain();
  master.gain.value = 0.14;
  master.connect(ctx.destination);

  // Warm romantic arpeggio progression (Fmaj7 -> C -> Dm7 -> Bbmaj7 -> Gm7 -> C7)
  const melodyNotes = [
    349.23, 440.0, 523.25, 659.25, 587.33, 523.25,
    329.63, 392.0, 523.25, 587.33, 523.25, 440.0,
    293.66, 349.23, 440.0, 523.25, 493.88, 440.0,
    233.08, 293.66, 349.23, 440.0, 392.0, 349.23,
  ];
  const bassNotes = [174.61, 130.81, 146.83, 116.54];

  let step = 0;
  let timer = null;
  let stopped = false;

  const playTone = (freq, duration, volume = 0.35, type = 'triangle') => {
    if (stopped || ctx.state === 'closed') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(volume, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    env.connect(master);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  };

  const tick = () => {
    if (stopped) return;
    const note = melodyNotes[step % melodyNotes.length];
    playTone(note, 1.45, 0.32, 'sine');
    playTone(note * 2, 0.9, 0.06, 'triangle');

    if (step % 6 === 0) {
      const bass = bassNotes[Math.floor(step / 6) % bassNotes.length];
      playTone(bass, 3.2, 0.28, 'sine');
    }
    step += 1;
  };

  return {
    async start() {
      stopped = false;
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (!timer) {
        tick();
        timer = setInterval(tick, 680);
      }
    },
    pause() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    },
    destroy() {
      stopped = true;
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      if (ctx.state !== 'closed') {
        ctx.close().catch(() => {});
      }
    },
  };
}

export default function MusicPlayer({
  shouldPlay = false,
  audioSrc = DEFAULT_AUDIO_SRC,
  songTitle = DEFAULT_SONG_TITLE,
  accent = '#9f7b4b',
  compact = false,
}) {
  const audioRef = useRef(null);
  const synthRef = useRef(null);
  const usingFallbackRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isFallback, setIsFallback] = useState(false);

  useEffect(() => {
    usingFallbackRef.current = false;
    setIsFallback(false);
    if (synthRef.current) {
      synthRef.current.pause();
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
    }
  }, [audioSrc]);

  const startFallback = useCallback(async () => {
    try {
      if (!synthRef.current) {
        synthRef.current = createRomanticSynth();
      }
      if (synthRef.current) {
        await synthRef.current.start();
        usingFallbackRef.current = true;
        setIsFallback(true);
        setIsPlaying(true);
      }
    } catch {
      setIsPlaying(false);
    }
  }, []);

  const startPlayback = useCallback(async () => {
    if (usingFallbackRef.current) {
      await startFallback();
      return;
    }

    const audio = audioRef.current;
    if (!audio) {
      await startFallback();
      return;
    }

    try {
      audio.volume = 0.55;
      audio.loop = true;
      await audio.play();
      setIsPlaying(true);
    } catch (err) {
      // Mobile Safari/Chrome autoplay policy blocks play() without direct gesture:
      // Keep the real MP3 ready for the user's tap instead of failing or switching to synth
      if (err && err.name === 'NotAllowedError') {
        setIsPlaying(false);
        return;
      }
      // If MP3 file doesn't exist or format fails, seamlessly fall back to romantic melody
      await startFallback();
    }
  }, [startFallback]);

  const pausePlayback = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (synthRef.current) {
      synthRef.current.pause();
    }
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    if (shouldPlay) {
      startPlayback();
    } else {
      pausePlayback();
    }
  }, [shouldPlay, startPlayback, pausePlayback]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (synthRef.current) {
        synthRef.current.destroy();
        synthRef.current = null;
      }
    };
  }, []);

  const handleToggle = () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      startPlayback();
    }
  };

  if (!shouldPlay) {
    return (
      <audio
        ref={audioRef}
        src={audioSrc}
        preload="none"
        onError={() => {
          usingFallbackRef.current = true;
        }}
      />
    );
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={audioSrc}
        preload="auto"
        onError={() => {
          usingFallbackRef.current = true;
          if (shouldPlay && !isPlaying) {
            startFallback();
          }
        }}
      />

      <motion.button
        type="button"
        className={`jk-music-pill ${compact ? 'is-compact' : ''} ${isPlaying ? 'is-playing' : ''}`}
        onClick={handleToggle}
        initial={{ opacity: 0, y: -10, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        aria-label={isPlaying ? `Jeda lagu ${songTitle}` : `Mainkan lagu ${songTitle}`}
        title={
          isFallback
            ? `${songTitle} (Melodi Instrumental — letak public/audio/satu-shaf-dibelakangku.mp3 untuk audio MP3 sebenar)`
            : `${songTitle} — Klik untuk ${isPlaying ? 'jeda' : 'mainkan'}`
        }
        style={{ '--music-accent': accent }}
      >
        <span className={`jk-music-disc ${isPlaying ? 'is-spinning' : ''}`}>
          <Disc3 size={16} />
        </span>

        <span className="jk-music-meta">
          <span className="jk-music-title">{songTitle}</span>
          {!compact && (
            <span className="jk-music-status">
              {isPlaying ? (
                <span className="jk-eq-bars" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              ) : (
                <Music size={10} />
              )}
              <span>{isPlaying ? 'Sedang Dimainkan' : 'Dijeda'}</span>
            </span>
          )}
        </span>

        <span className="jk-music-toggle">
          {isPlaying ? <Pause size={12} /> : <Play size={12} />}
        </span>
      </motion.button>
    </>
  );
}
