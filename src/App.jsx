import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import styles from './App.module.css';
import Hero from './components/Hero/Hero';
import Mission from './sections/Mission/Mission';
import Timeline from './sections/Timeline/Timeline';
import AllTeams from './sections/AllTeams/AllTeams';
import Pools from './sections/Pool/Pools';
import Winners from './sections/Winners/Winners';

const CRITICAL_IMAGES = [
  '/shadow-hero-bg.jpg',
  '/shadow-ninja-3d.png',
  '/shuriken.png',
  '/pool-azure-ninja.png',
  '/pool-crimson-ninja.png',
  '/pool-yellow-ninja.png',
  '/pool-green-ninja.png',
  '/battle-scroll-master.png',
  '/winners-squad.png',
];

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [assetsReady, setAssetsReady] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const audioRef = useRef(null);

  // Preload all site images before revealing the page
  useEffect(() => {
    let cancelled = false;
    let loaded = 0;
    const total = CRITICAL_IMAGES.length;

    const markDone = () => {
      if (cancelled) return;
      loaded += 1;
      setLoadProgress(Math.round((loaded / total) * 100));
      if (loaded >= total) {
        setTimeout(() => {
          if (!cancelled) setAssetsReady(true);
        }, 250);
      }
    };

    CRITICAL_IMAGES.forEach((src) => {
      const img = new Image();
      img.onload = markDone;
      img.onerror = markDone;
      img.src = src;
    });

    // Safety fallback so slow connections never stall indefinitely
    const safetyTimer = setTimeout(() => {
      if (!cancelled) setAssetsReady(true);
    }, 12000);

    return () => {
      cancelled = true;
      clearTimeout(safetyTimer);
    };
  }, []);

  // Initialize Audio once
  useEffect(() => {
    audioRef.current = new Audio('/Avengers.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch((error) => {
        console.log('Audio playback failed:', error);
      });
      setIsPlaying(true);
    }
  };

  if (!assetsReady) {
    return (
      <div className={styles.preloaderScreen}>
        <div className={styles.preloaderInner}>
          <span className={styles.preloaderKicker}>BETATHON 2026</span>
          <h1 className={styles.preloaderTitle}>ENTERING THE SHADOW ARENA</h1>
          <div className={styles.preloaderTrack}>
            <div
              className={styles.preloaderFill}
              style={{ width: `${loadProgress}%` }}
            />
          </div>
          <span className={styles.preloaderPct}>{loadProgress}%</span>
        </div>
      </div>
    );
  }

  return (
    <main className={styles.container}>
      {/* --- MUSIC CONTROLLER (Fixed) --- */}
      <button
        className={`${styles.musicBtn} ${isPlaying ? styles.playing : ''}`}
        onClick={toggleMusic}
        title={isPlaying ? 'Pause Music' : 'Play Theme'}
      >
        {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}

        {isPlaying && (
          <span className={styles.soundWave}>
            <span className={styles.bar}></span>
            <span className={styles.bar}></span>
            <span className={styles.bar}></span>
          </span>
        )}
      </button>

      {/* --- PAGE SECTIONS --- */}
      <Hero />
      <Mission />
      <Timeline />
      <AllTeams />
      <Pools />
      <Winners />
    </main>
  );
}

export default App;
