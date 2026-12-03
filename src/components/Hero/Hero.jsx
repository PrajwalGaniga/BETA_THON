import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Calendar, MapPin,
  Target, Clock, Users, Trophy, ChevronDown, ArrowRight
} from 'lucide-react';
import styles from './Hero.module.css';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%';

const useBetathonScramble = () => {
  const fullTarget = 'BETATHON';
  const [text, setText] = useState(() =>
    fullTarget.split('').map(() => CHARS[Math.floor(Math.random() * CHARS.length)]).join('')
  );

  useEffect(() => {
    const startTime = Date.now();
    const scrambleMs = 2000;
    const arrangeMs = 2000;
    const totalMs = scrambleMs + arrangeMs;

    const intervalId = setInterval(() => {
      const elapsed = Date.now() - startTime;
      if (elapsed >= totalMs) {
        setText(fullTarget);
        clearInterval(intervalId);
        return;
      }

      const lockedCount =
        elapsed < scrambleMs
          ? 0
          : Math.min(
              fullTarget.length,
              Math.floor(((elapsed - scrambleMs) / arrangeMs) * fullTarget.length) + 1
            );

      setText(
        fullTarget
          .split('')
          .map((char, idx) =>
            idx < lockedCount ? char : CHARS[Math.floor(Math.random() * CHARS.length)]
          )
          .join('')
      );
    }, 50);

    return () => clearInterval(intervalId);
  }, []);

  return {
    betaText: text.slice(0, 4),
    thonText: text.slice(4, 8),
  };
};

const Hero = () => {
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 500], [0, 80]);
  const yTitle = useTransform(scrollY, [0, 500], [0, 180]);
  const yNinja = useTransform(scrollY, [0, 500], [0, -90]);

  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const { betaText, thonText } = useBetathonScramble();

  const navItems = [
    { id: 'mission', label: 'The Mission', icon: <Target size={20} /> },
    { id: 'timeline', label: 'Timeline', icon: <Clock size={20} /> },
    { id: 'pools', label: 'Pools', icon: <Users size={20} /> },
    { id: 'winners', label: 'Results', icon: <Trophy size={20} /> },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateY: x * 12,
      rotateX: -y * 10,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <section
      className={styles.heroWrapper}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 1. MULTI-NINJA LEAPING BACKGROUND */}
      <motion.div style={{ y: yBg }} className={styles.bgImageWrapper}>
        <motion.img
          src="/shadow-hero-bg.jpg"
          alt="Shadow Fight Ninjas Background"
          className={styles.bgImage}
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1.02, opacity: 0.72 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />
        <div className={styles.bgVignette}></div>
      </motion.div>

      {/* 2. NOISE TEXTURE OVERLAY */}
      <div className={styles.noise}></div>

      {/* 3. SUBTLE ACCENT AURA GLOW (~10% color budget) */}
      <div className={styles.bgGlows}>
        <div className={styles.auraCore}></div>
      </div>

      {/* 4. MAIN CONTENT */}
      <div className={styles.container}>
        {/* TOP BAR: Info Pills */}
        <motion.div
          className={styles.topBar}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'circOut' }}
        >
          <div className={styles.infoPill}>
            <Calendar size={16} /> <span>MON, DEC 7, 2026</span>
          </div>
          <div className={styles.infoPill}>
            <MapPin size={16} /> <span>4TH FLOOR LAB</span>
          </div>
          <div className={styles.infoPill}>
            <Clock size={16} /> <span>6-HR SOFTWARE HACKATHON</span>
          </div>
        </motion.div>

        {/* CENTERED MASSIVE TYPOGRAPHY (BETA / THON) */}
        <motion.div style={{ y: yTitle }} className={styles.titleContainer}>
          <motion.h1
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className={styles.megaText}
          >
            {betaText}
          </motion.h1>
          <motion.h1
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`${styles.megaText} ${styles.outline}`}
          >
            {thonText}
          </motion.h1>
        </motion.div>

        {/* 3D POP-OUT NINJA FOREGROUND */}
        <motion.div
          className={styles.ninja3dWrapper}
          style={{ y: yNinja }}
          initial={{ scale: 0.82, opacity: 0, z: -80 }}
          animate={{ scale: 1, opacity: 1, z: 0 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        >
          <div className={styles.flipHorizontal}>
            <motion.div
              className={styles.ninja3dStage}
              animate={{
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
              }}
              transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            >
              <motion.img
                src="/shadow-ninja-3d.png"
                alt="Shadow Fight 3D Ninja"
                className={styles.ninja3d}
                animate={{
                  y: [-12, 12, -12],
                  scale: [1, 1.035, 1],
                }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </motion.div>
          </div>
        </motion.div>

        {/* SUBTITLE */}
        <div className={styles.bottomContent}>
          <motion.p
            className={styles.tagline}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            The hunt for the real <span className={styles.highlight}>Beta</span> begins.
          </motion.p>
        </div>
      </div>

      {/* 5. THE COMMAND DOCK (Monochrome Glass Navigation) */}
      <motion.div
        className={styles.dockWrapper}
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, type: 'spring', stiffness: 100 }}
      >
        <div className={styles.glassDock}>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={styles.dockItem}
              onClick={() => scrollToSection(item.id)}
            >
              <div className={styles.iconBox}>
                {item.icon}
              </div>
              <span className={styles.dockLabel}>{item.label}</span>
            </button>
          ))}

          <div className={styles.verticalDivider}></div>

          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSef0XFK7RAMoBZ89-3Q3XcGMVpZety9CXkZ_-HFMPnCxUEz7w/viewform?usp=publish-editor"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.registerBtn}
          >
            <span>REGISTER</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </motion.div>

      {/* SCROLL INDICATOR */}
      <motion.div
        className={styles.scrollIndicator}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={24} color="#a1a1aa" />
      </motion.div>
    </section>
  );
};

export default Hero;
