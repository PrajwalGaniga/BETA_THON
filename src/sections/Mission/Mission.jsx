import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Clock } from 'lucide-react';
import styles from './Mission.module.css';

const Mission = () => {
  const [pulseBoost, setPulseBoost] = useState(false);

  const handleSealInspect = () => {
    setPulseBoost(true);
    setTimeout(() => setPulseBoost(false), 1200);
  };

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

        {/* --- SPINNING SHURIKEN SEAL & SUSPENSE REVEAL --- */}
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
      </div>
    </section>
  );
};

export default Mission;
