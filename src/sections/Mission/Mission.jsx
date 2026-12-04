import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Clock, Download, Sparkles } from 'lucide-react';
import { DISPLAY_FLAGS } from '../../config/displayConfig';
import styles from './Mission.module.css';

const CURSED_CHEST_START = '/cursed-chest-start.png';
const CURSED_CHEST_GIF = encodeURI(
  '/Cursed Chest Awakens_ Ninja’s Red-Glowing Reveal.gif'
);
const CURSED_CHEST_END = '/cursed-chest-end.png';
const GIF_DURATION_MS = 6350; // 16 frames @ 6400ms total
const PROBLEM_STATEMENT_PDF = '/BETATHON_Problem_Statement.pdf';

// Conceptual BODYVERSE challenge narrative (zero implementation hints or rubrics)
const SYSTEM_HIGHLIGHTS = [
  {
    id: 'neural',
    label: 'NEURAL',
    accent: 'blue',
    hotspotTop: '11%',
    title: 'Cognitive & Nervous System',
    insight:
      'Sleep sufficiency, screen habits, mental focus, and daily stress continuously shape cognitive recovery and clarity.',
  },
  {
    id: 'respiratory',
    label: 'RESPIRATORY',
    accent: 'blue',
    hotspotTop: '28%',
    title: 'Respiratory Endurance',
    insight:
      'Cardio sports, aerobic movement, and active routines leave measurable footprints on breathing stamina and energy.',
  },
  {
    id: 'cardio',
    label: 'CARDIO',
    accent: 'crimson',
    hotspotTop: '33%',
    title: 'Cardiovascular Rhythm',
    insight:
      'Physical exertion, rest cycles, and daily movement patterns influence heart workload and overall vitality.',
  },
  {
    id: 'muscular',
    label: 'MUSCULAR',
    accent: 'crimson',
    hotspotTop: '46%',
    title: 'Muscular & Metabolic State',
    insight:
      'Workouts, nutrition, hydration, and recovery periods determine strength adaptation, fatigue, and physical readiness.',
  },
  {
    id: 'skeletal',
    label: 'SKELETAL',
    accent: 'gold',
    hotspotTop: '68%',
    title: 'Skeletal & External Form',
    insight:
      'Prolonged sitting, posture, physical load, and injuries connect internal strain with visible external form.',
  },
];

const BODYVERSE_STORY = [
  {
    tag: 'THE PROBLEM',
    tone: 'crimson',
    text: 'Every meal, workout, hour of sleep, screen session, and burst of focus shapes how our body functions—yet daily life stays fragmented, leaving us blind to how our habits collectively transform our well-being.',
  },
  {
    tag: 'THE VISION',
    tone: 'blue',
    text: 'An intelligent Human Digital Twin: a living digital reflection that connects everyday lifestyle choices with the internal physiological systems and external physical evolution of the individual.',
  },
  {
    tag: 'THE OUTCOME',
    tone: 'gold',
    text: 'Go beyond merely recording daily activities. Help individuals understand their body as one dynamic, interconnected system responding to how they live every day.',
  },
];

const Mission = () => {
  const [pulseBoost, setPulseBoost] = useState(false);
  const [activeSystemId, setActiveSystemId] = useState('cardio');
  // 'idle' (start frame) | 'playing' (6.4s GIF) | 'opened' (held on last frame until reload)
  const [chestState, setChestState] = useState('idle');
  const [gifRunId, setGifRunId] = useState(0);
  const chestTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (chestTimerRef.current) clearTimeout(chestTimerRef.current);
    };
  }, []);

  const handleSealInspect = () => {
    setPulseBoost(true);
    setTimeout(() => setPulseBoost(false), 1200);
  };

  const triggerPdfDownload = () => {
    const link = document.createElement('a');
    link.href = PROBLEM_STATEMENT_PDF;
    link.download = 'BETATHON_2026_BODYVERSE_Problem_Statement.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleChestDownload = () => {
    if (chestState === 'playing') return;

    if (chestState === 'opened') {
      triggerPdfDownload();
      return;
    }

    setGifRunId(Date.now());
    setChestState('playing');

    chestTimerRef.current = setTimeout(() => {
      setChestState('opened');
      triggerPdfDownload();
      chestTimerRef.current = null;
    }, GIF_DURATION_MS);
  };

  const chestImageSrc =
    chestState === 'idle'
      ? CURSED_CHEST_START
      : chestState === 'playing'
      ? `${CURSED_CHEST_GIF}?run=${gifRunId}`
      : CURSED_CHEST_END;

  const activeSystem =
    SYSTEM_HIGHLIGHTS.find((s) => s.id === activeSystemId) || SYSTEM_HIGHLIGHTS[2];

  return (
    <section id="mission" className={styles.missionWrapper}>
      <div className={styles.fixedBackground}></div>

      {/* Subtle organic SVG mist contour bridging Hero (#050505) into Mission */}
      <svg
        className={styles.topWaveDivider}
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,0 L1440,0 L1440,36 C1180,92 860,12 580,58 C340,98 160,34 0,68 Z"
          fill="#050505"
        />
      </svg>

      <div className={styles.missionContainer}>
        {/* --- COMPACT GLITCH TRANSMISSION (NO CARDS) --- */}
        <motion.div
          className={styles.glitchBriefing}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
        >
          <span className={styles.transmissionTag}>
            // CLASSIFIED BRIEFING • ZERO PRIOR INTEL
          </span>

          <h2
            className={styles.glitchHeadline}
            data-text="ENTER THE DOJO BLIND."
          >
            ENTER THE DOJO BLIND.
          </h2>

          <p className={styles.glitchCopy}>
            No leaks. No pre-built templates. Every team faces the challenge for the
            first time when the 6-hour clock strikes.
          </p>
        </motion.div>

        {/* --- SPINNING SHURIKEN SEAL OR BODYVERSE CHALLENGE REVEAL --- */}
        {!DISPLAY_FLAGS.PROBLEM_STATEMENT ? (
          <motion.div
            className={styles.sealStage}
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.statusPill}>
              <Lock size={13} />
              <span>PROBLEM STATEMENT LOCKED</span>
            </div>

            <h1
              className={styles.lockedTitle}
              data-text="SCROLL SEALED UNTIL EVENT DAY."
            >
              SCROLL SEALED UNTIL EVENT DAY.
            </h1>

            {/* Spinning Shuriken Centerpiece */}
            <button
              type="button"
              className={styles.shurikenTrigger}
              onClick={handleSealInspect}
              aria-label="Problem Statement Sealed Until Event Day"
            >
              <div className={styles.sealRingOuter}></div>
              <div className={styles.sealRingInner}></div>
              <div className={styles.shurikenAura}></div>
              <motion.img
                src="/shuriken.png"
                alt="Spinning Shadow Shuriken"
                className={styles.shurikenImg}
                animate={{ rotate: 360 }}
                transition={{
                  duration: pulseBoost ? 1.1 : 8,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            </button>

            <motion.div
              className={styles.revealMetaLine}
              animate={pulseBoost ? { scale: [1, 1.04, 1] } : {}}
              transition={{ duration: 0.35 }}
            >
              <Clock size={14} />
              <span>
                UNSEALING LIVE: <strong>MON, 7 DEC 2026</strong> •{' '}
                <strong>4TH FLOOR LAB</strong> • <strong>6-HR HACKATHON</strong>
              </span>
            </motion.div>
          </motion.div>
        ) : (
          <div className={styles.unsealedStage}>
            {/* Shuriken Motion-Graphic Strike Header */}
            <div className={styles.shurikenStrikeArena}>
              <motion.div
                className={styles.slashBeam}
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: [0, 1, 0.35] }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.div
                className={styles.shockwaveRing}
                initial={{ scale: 0.2, opacity: 0.9 }}
                whileInView={{ scale: 2.2, opacity: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
              />
              <motion.div
                className={styles.strikeShurikenWrap}
                initial={{ x: -240, y: -60, rotate: -720, scale: 0.35, opacity: 0 }}
                whileInView={{ x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.img
                  src="/shuriken.png"
                  alt="Unsealed Shuriken Emblem"
                  className={styles.strikeShuriken}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                />
              </motion.div>
            </div>

            <motion.div
              className={styles.unsealedPill}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.5 }}
            >
              <Unlock size={13} />
              <span>PROBLEM STATEMENT UNSEALED • LIVE</span>
            </motion.div>

            {/* Interactive BODYVERSE 3D Digital Twin Showcase */}
            <motion.div
              className={styles.bodyverseShowcase}
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: 0.3, duration: 0.65 }}
            >
              {/* Left: 3D Human Digital Twin Figure + Interactive Hotspot Nodes */}
              <div className={styles.twinColumn}>
                <div className={styles.twinStage}>
                  <div className={styles.twinOrbitOuter} aria-hidden="true" />
                  <div className={styles.twinAura} aria-hidden="true" />

                  <motion.img
                    src="/digital-twin-body-3d.png"
                    alt="BODYVERSE 3D Human Digital Twin"
                    className={styles.twinImg}
                    animate={{ y: [-4, 4, -4] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  />

                  {/* Interactive System Nodes on the 3D Figure */}
                  {SYSTEM_HIGHLIGHTS.map((sys) => {
                    const isActive = sys.id === activeSystemId;
                    return (
                      <button
                        key={sys.id}
                        type="button"
                        onClick={() => setActiveSystemId(sys.id)}
                        style={{ top: sys.hotspotTop }}
                        className={`${styles.twinHotspot} ${
                          styles[`hotspot_${sys.accent}`]
                        } ${isActive ? styles.twinHotspotActive : ''}`}
                        aria-label={`Inspect ${sys.title}`}
                      >
                        <span className={styles.hotspotPulse} />
                        <span className={styles.hotspotCore} />
                      </button>
                    );
                  })}
                </div>

                {/* System Selector Chips */}
                <div className={styles.systemChips}>
                  {SYSTEM_HIGHLIGHTS.map((sys) => (
                    <button
                      key={sys.id}
                      type="button"
                      onClick={() => setActiveSystemId(sys.id)}
                      className={`${styles.systemChip} ${
                        sys.id === activeSystemId
                          ? styles[`chipActive_${sys.accent}`]
                          : ''
                      }`}
                    >
                      {sys.label}
                    </button>
                  ))}
                </div>

                {/* Active System Conceptual Insight */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSystem.id}
                    className={styles.systemInsightCard}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    <span className={styles.insightKicker}>
                      <Sparkles size={12} /> {activeSystem.title}
                    </span>
                    <p>{activeSystem.insight}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right: BODYVERSE Storyline (The Problem, The Vision, The Outcome) */}
              <div className={styles.storyColumn}>
                <div className={styles.storyHeader}>
                  <span className={styles.trackBadge}>TRACK: FITNESS</span>
                  <h2 className={styles.bodyverseTitle}>
                    BODY<span>VERSE</span>
                  </h2>
                  <p className={styles.bodyverseTagline}>
                    Your Life. Your Body. Your Digital Twin.
                  </p>
                </div>

                <div className={styles.storyCards}>
                  {BODYVERSE_STORY.map((item) => (
                    <div
                      key={item.tag}
                      className={`${styles.storyItem} ${styles[`story_${item.tone}`]}`}
                    >
                      <span className={styles.storyTag}>{item.tag}</span>
                      <p>{item.text}</p>
                    </div>
                  ))}
                </div>

                <blockquote className={styles.organizerMantra}>
                  “Don&apos;t build another fitness tracker. Build a system that explains
                  the human body through the person&apos;s lifestyle.”
                </blockquote>
              </div>
            </motion.div>

            {/* Cursed Chest GIF + Problem Statement PDF Download */}
            <motion.div
              className={styles.chestVaultCard}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <div className={styles.chestMediaWrap}>
                <img
                  src={chestImageSrc}
                  alt="Cursed Chest Red-Glowing Reveal"
                  className={styles.chestGif}
                />
              </div>

              <div className={styles.chestInfo}>
                <span className={styles.chestTag}>OFFICIAL CHALLENGE DOSSIER // PDF</span>
                <h3 className={styles.chestTitle}>UNSEAL THE FULL SCROLL</h3>
                <p className={styles.chestCopy}>
                  Download the official BETATHON 2026 BODYVERSE challenge document
                  with the full storyline and arena roadmap.
                </p>
                <button
                  type="button"
                  onClick={handleChestDownload}
                  disabled={chestState === 'playing'}
                  className={styles.chestDownloadBtn}
                >
                  <Download size={18} />
                  <span>
                    {chestState === 'playing'
                      ? 'UNSEALING SCROLL...'
                      : 'DOWNLOAD PROBLEM STATEMENT PDF'}
                  </span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Mission;
