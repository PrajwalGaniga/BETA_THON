import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock, Users, Zap, Code, Mic, Trophy,
  Gavel, Maximize2, Minimize2, AlertCircle, ChevronDown
} from 'lucide-react';
import styles from './Timeline.module.css';

// --- REUSABLE TOURNAMENT DATA ---
const SCHEDULE_STAGES = [
  {
    stage: '01',
    time: '09:00 AM',
    end: '09:30 AM',
    title: 'PROBLEM STATEMENT RELEASE',
    desc: 'Official problem statement uploaded & arena briefing.',
    icon: Users,
  },
  {
    stage: '02',
    time: '09:30 AM',
    title: 'HACKATHON BEGINS',
    desc: 'Teams start working. The 6-hour Shadow Battle is live.',
    icon: Zap,
  },
  {
    stage: '03',
    time: '12:00 PM',
    title: 'FIRST MENTORING ROUND',
    desc: 'Key checkpoint for splitting teams into Pools A, B, C, and D.',
    icon: Code,
  },
  {
    stage: '04',
    time: '03:30 PM',
    title: 'FIRST PHASE EVALUATION',
    desc: 'Each pool is evaluated; top 1 winner from each pool advances to the Finals.',
    icon: Gavel,
  },
  {
    stage: '05',
    time: 'FINAL STAGE',
    title: 'FINAL PRESENTATION & CORONATION',
    desc: 'Top teams present in front of everyone after evaluation, followed by Winner Announcement.',
    icon: Trophy,
    isFinal: true,
  },
];

const DOJO_RULES = [
  {
    num: '01',
    title: 'TEAM STRUCTURE',
    icon: Users,
    items: ['2–4 Members', '₹100 Entry Fee (Per Team)', 'BYOD (Laptops + Chargers)'],
  },
  {
    num: '02',
    title: 'CODE POLICY',
    icon: Code,
    items: ['Fresh Code Only', 'No Pre-built Templates', 'Open Source Libraries Allowed'],
  },
];

const SCORING_SYSTEM = {
  top4: [
    { label: 'Innovation', pct: 30 },
    { label: 'Functionality', pct: 30 },
    { label: 'UI/UX', pct: 20 },
    { label: 'Pitch', pct: 20 },
  ],
  finals: [
    { label: 'Innovation', pct: 20 },
    { label: 'Functionality', pct: 20 },
    { label: 'UI/UX', pct: 20 },
    { label: 'Pitch', pct: 20 },
    { label: 'Market Viability', pct: 20 },
  ],
};

const HACKATHON_START = new Date('2026-12-07T09:30:00');
const HACKATHON_END = new Date('2026-12-07T15:30:00');

const Timeline = () => {
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 6, minutes: 0, seconds: 0 });
  const [timerStatus, setTimerStatus] = useState('standby');

  const computeTimerState = () => {
    const now = new Date();
    if (now < HACKATHON_START) {
      return {
        status: 'standby',
        time: { days: 0, hours: 6, minutes: 0, seconds: 0 },
      };
    }

    const difference = HACKATHON_END - now;
    if (difference > 0) {
      return {
        status: 'running',
        time: {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        },
      };
    }

    return { status: 'ended', time: null };
  };

  useEffect(() => {
    const update = () => {
      const next = computeTimerState();
      setTimerStatus(next.status);
      setTimeLeft(next.time);
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="timeline" className={styles.wrapper}>
      {/* Subtle floating crimson embers */}
      <div className={styles.embersLayer} aria-hidden="true">
        <span className={styles.ember}></span>
        <span className={styles.ember}></span>
        <span className={styles.ember}></span>
        <span className={styles.ember}></span>
      </div>

      {/* 1. CINEMATIC ARENA HERO */}
      <div className={styles.arenaHero}>
        <motion.img
          src="/pool-blue-duo.png"
          alt=""
          aria-hidden="true"
          className={`${styles.arenaArtwork} ${styles.artworkLeft}`}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 0.22, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        />
        <motion.img
          src="/pool-red-duo.png"
          alt=""
          aria-hidden="true"
          className={`${styles.arenaArtwork} ${styles.artworkRight}`}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 0.24, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        />

        <motion.div
          className={styles.arenaHeroInner}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className={styles.arenaKicker}>TOURNAMENT CODEX // BETATHON 2026</span>
          <h2 className={styles.arenaTitle}>SHADOW ARENA</h2>
          <p className={styles.arenaSubtitle}>YOUR MISSION. YOUR RULES. YOUR BATTLE.</p>

          {/* LIVE DEADLINE BAR (Frozen at 6H until Dec 7, 9:30 AM) */}
          <div className={styles.timerBar}>
            <div className={styles.timerMeta}>
              <span className={`${styles.liveDot} ${timerStatus === 'standby' ? styles.standbyDot : ''}`}></span>
              <span className={styles.timerLabel}>
                {timerStatus === 'standby' ? '6-HR HACKATHON' : 'ROUND 1 DEADLINE'}
              </span>
            </div>

            {timerStatus !== 'ended' && timeLeft ? (
              <div className={styles.miniClock}>
                <TimeUnit val={timeLeft.hours} label="HRS" />
                <span className={styles.miniColon}>:</span>
                <TimeUnit val={timeLeft.minutes} label="MIN" />
                <span className={styles.miniColon}>:</span>
                <TimeUnit val={timeLeft.seconds} label="SEC" />
              </div>
            ) : (
              <span className={styles.timeUpMini}>TIME UP</span>
            )}

            {timerStatus === 'standby' && (
              <span className={styles.standbyNote}>STARTS AT 9:30 AM • DEC 7</span>
            )}

            <button
              type="button"
              className={styles.expandBtn}
              onClick={() => setIsFullScreen(true)}
              title="Enter Focus Mode"
            >
              <Maximize2 size={16} />
              <span>FOCUS</span>
            </button>
          </div>

          <div className={styles.scrollCue}>
            <ChevronDown size={20} />
          </div>
        </motion.div>
      </div>

      {/* 2. THE BATTLE PATH — CONTINUOUS VERTICAL TIMELINE */}
      <div className={styles.sectionBlock}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionKicker}>01 // MISSION PROGRESSION</span>
          <h3 className={styles.sectionHeading}>THE BATTLE PATH</h3>
        </div>

        <div className={styles.battlePathLayout}>
          <div className={styles.battlePath}>
            <div className={styles.crimsonSpine} aria-hidden="true"></div>

            {SCHEDULE_STAGES.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.stage}
                  className={`${styles.pathRow} ${item.isFinal ? styles.finalRow : ''}`}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                >
                  <div className={styles.timeCol}>
                    <span className={styles.timeValue}>{item.time}</span>
                    {item.end && <span className={styles.timeEnd}>UNTIL {item.end}</span>}
                  </div>

                  <div className={styles.nodeCol}>
                    <div className={`${styles.checkpoint} ${item.isFinal ? styles.finalCheckpoint : ''}`}>
                      <Icon size={15} />
                    </div>
                  </div>

                  <div className={styles.detailCol}>
                    <div className={styles.stageRowHeader}>
                      <span className={styles.stageNum}>{item.stage}</span>
                      <h4 className={styles.stageTitle}>{item.title}</h4>
                    </div>
                    <p className={styles.stageDesc}>{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            className={styles.battleScrollCol}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            <div className={styles.scrollFlip}>
              <motion.img
                src="/battle-scroll-master.png"
                alt="Shadow Master Unfurled Battle Scroll"
                className={styles.battleScrollImg}
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* 3. THE DOJO CODE — EDITORIAL RULEBOOK */}
      <div className={styles.sectionBlock}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionKicker}>02 // TOURNAMENT REGULATIONS</span>
          <h3 className={styles.sectionHeading}>THE DOJO CODE</h3>
        </div>

        <div className={styles.codexList}>
          {DOJO_RULES.map((section, idx) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={section.num}
                className={styles.codexRow}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <div className={styles.codexNumCol}>
                  <span className={styles.codexNum}>{section.num}</span>
                </div>

                <div className={styles.codexTitleCol}>
                  <div className={styles.codexHeadingRow}>
                    <Icon size={18} className={styles.codexIcon} />
                    <h4>{section.title}</h4>
                  </div>
                </div>

                <ul className={styles.codexItems}>
                  {section.items.map((rule, rIdx) => (
                    <li key={rIdx}>{rule}</li>
                  ))}
                </ul>
              </motion.div>
            );
          })}

          <div className={styles.juryNote}>
            <AlertCircle size={18} />
            <p>
              <strong>JURY MANDATE:</strong> Decisions made by the jury are final and binding.
            </p>
          </div>
        </div>
      </div>

      {/* 4. THE JUDGMENT — SCORING SYSTEM */}
      <div className={styles.sectionBlock}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionKicker}>03 // EVALUATION MATRIX</span>
          <h3 className={styles.sectionHeading}>THE JUDGMENT</h3>
        </div>

        <div className={styles.judgmentGrid}>
          <ScoringColumn
            badge="PRELIMINARY ROUND"
            title="TOP 4 SELECTION"
            criteria={SCORING_SYSTEM.top4}
          />
          <ScoringColumn
            badge="CHAMPIONSHIP ROUND"
            title="GRAND FINALS"
            criteria={SCORING_SYSTEM.finals}
            isFinals
          />
        </div>
      </div>

      {/* 5. FINAL CALL TO ACTION */}
      <motion.div
        className={styles.closingBanner}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <img
          src="/shuriken.png"
          alt=""
          aria-hidden="true"
          className={styles.closingAccent}
        />
        <h3 className={styles.closingTitle}>ONLY THE STRONG SURVIVE.</h3>
        <p className={styles.closingSub}>PREPARE YOUR TEAM. ENTER THE ARENA.</p>
      </motion.div>

      {/* --- FULL SCREEN FOCUS OVERLAY --- */}
      <AnimatePresence>
        {isFullScreen && (
          <motion.div
            className={styles.fsOverlay}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
          >
            <div className={styles.fsBackground}>
              <motion.img
                src="/shadow-ninja-3d.png"
                alt="Shadow Warrior"
                className={styles.fsNinja}
                animate={{ y: [-14, 14, -14] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.img
                src="/shuriken.png"
                alt=""
                aria-hidden="true"
                className={styles.fsSeal}
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              />
            </div>

            <div className={styles.fsContent}>
              <div className={styles.fsHeader}>
                <span className={styles.fsTitle}>BETATHON 2026</span>
                <span className={styles.fsSubtitle}>
                  {timerStatus === 'standby' ? 'STARTS AT 9:30 AM • DEC 7' : 'ROUND 1 ENDS IN'}
                </span>
              </div>

              {timerStatus !== 'ended' && timeLeft ? (
                <div className={styles.fsClock}>
                  <FSTimeUnit val={timeLeft.hours} label="HOURS" />
                  <span className={styles.fsColon}>:</span>
                  <FSTimeUnit val={timeLeft.minutes} label="MINUTES" />
                  <span className={styles.fsColon}>:</span>
                  <FSTimeUnit val={timeLeft.seconds} label="SECONDS" />
                </div>
              ) : (
                <h1 className={styles.fsTimeUp}>TIME&apos;S UP!</h1>
              )}
            </div>

            <button
              type="button"
              className={styles.minimizeBtn}
              onClick={() => setIsFullScreen(false)}
            >
              <Minimize2 size={20} />
              <span>EXIT FOCUS MODE</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

// --- REUSABLE SUB-COMPONENTS ---

const ScoringColumn = ({ badge, title, criteria, isFinals = false }) => (
  <motion.div
    className={`${styles.scoringPanel} ${isFinals ? styles.scoringFinals : ''}`}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 0.5 }}
  >
    <div className={styles.scoringHeader}>
      <span className={styles.scoringBadge}>{badge}</span>
      <h4>{title}</h4>
    </div>

    <div className={styles.barsStack}>
      {criteria.map((item, idx) => (
        <div key={item.label} className={styles.barRow}>
          <div className={styles.barLabelRow}>
            <span className={styles.barName}>{item.label}</span>
            <span className={styles.barPct}>{item.pct}%</span>
          </div>
          <div className={styles.barTrack}>
            <motion.div
              className={styles.barFill}
              initial={{ width: 0 }}
              whileInView={{ width: `${item.pct}%` }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, delay: idx * 0.08, ease: 'easeOut' }}
            />
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

const TimeUnit = ({ val, label }) => (
  <div className={styles.timeUnit}>
    <span className={styles.val}>{val < 10 ? `0${val}` : val}</span>
    <span className={styles.lbl}>{label}</span>
  </div>
);

const FSTimeUnit = ({ val, label }) => (
  <div className={styles.fsUnit}>
    <div className={styles.fsValBox}>{val < 10 ? `0${val}` : val}</div>
    <span className={styles.fsLbl}>{label}</span>
  </div>
);

export default Timeline;
