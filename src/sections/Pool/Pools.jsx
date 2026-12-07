import React, { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Swords, MoveHorizontal } from 'lucide-react';
import { DISPLAY_FLAGS } from '../../config/displayConfig';
import { ALL_BETATHON_TEAMS, POOL_KEYS, POOL_META } from '../../data/betathonTeams';
import TeamScroll from '../../components/TeamScroll/TeamScroll';
import styles from './Pools.module.css';

const ENERGY_MOTES_BY_INDEX = [
  [
    { top: '18%', left: '14%', delay: '0s', size: 6 },
    { top: '34%', right: '16%', delay: '0.9s', size: 5 },
    { top: '62%', left: '20%', delay: '1.6s', size: 4 },
    { top: '72%', right: '22%', delay: '0.4s', size: 6 },
  ],
  [
    { top: '20%', right: '14%', delay: '0.2s', size: 6 },
    { top: '36%', left: '16%', delay: '1.1s', size: 5 },
    { top: '60%', right: '20%', delay: '1.7s', size: 4 },
    { top: '74%', left: '22%', delay: '0.6s', size: 6 },
  ],
  [
    { top: '16%', left: '18%', delay: '0.3s', size: 6 },
    { top: '38%', right: '14%', delay: '1.0s', size: 5 },
    { top: '58%', left: '16%', delay: '1.5s', size: 4 },
    { top: '70%', right: '20%', delay: '0.7s', size: 6 },
  ],
  [
    { top: '22%', right: '16%', delay: '0.1s', size: 6 },
    { top: '35%', left: '14%', delay: '0.8s', size: 5 },
    { top: '64%', right: '18%', delay: '1.4s', size: 4 },
    { top: '72%', left: '20%', delay: '0.5s', size: 6 },
  ],
];

const POOL_CLASS_MAP = {
  A: {
    fighter: styles.fighterAzure,
    aura: styles.auraAzure,
    mote: styles.moteAzure,
    floorShadow: styles.floorShadowAzure,
    poolCode: styles.poolCodeAzure,
    btn: styles.btnAzure,
    btnActive: styles.btnAzureActive,
    sealed: styles.sealedAzure,
    scroll: styles.scrollAzure,
    pill: styles.pillAzure,
    pillActive: styles.pillAzureActive,
  },
  B: {
    fighter: styles.fighterCrimson,
    aura: styles.auraCrimson,
    mote: styles.moteCrimson,
    floorShadow: styles.floorShadowCrimson,
    poolCode: styles.poolCodeCrimson,
    btn: styles.btnCrimson,
    btnActive: styles.btnCrimsonActive,
    sealed: styles.sealedCrimson,
    scroll: styles.scrollCrimson,
    pill: styles.pillCrimson,
    pillActive: styles.pillCrimsonActive,
  },
  C: {
    fighter: styles.fighterYellow,
    aura: styles.auraYellow,
    mote: styles.moteYellow,
    floorShadow: styles.floorShadowYellow,
    poolCode: styles.poolCodeYellow,
    btn: styles.btnYellow,
    btnActive: styles.btnYellowActive,
    sealed: styles.sealedYellow,
    scroll: styles.scrollYellow,
    pill: styles.pillYellow,
    pillActive: styles.pillYellowActive,
  },
  D: {
    fighter: styles.fighterGreen,
    aura: styles.auraGreen,
    mote: styles.moteGreen,
    floorShadow: styles.floorShadowGreen,
    poolCode: styles.poolCodeGreen,
    btn: styles.btnGreen,
    btnActive: styles.btnGreenActive,
    sealed: styles.sealedGreen,
    scroll: styles.scrollGreen,
    pill: styles.pillGreen,
    pillActive: styles.pillGreenActive,
  },
};

const Pools = () => {
  const [activePool, setActivePool] = useState('A');
  const stageRef = useRef(null);
  const fighterRefs = useRef({});
  const scrollTimerRef = useRef(null);

  const poolData = useMemo(
    () =>
      POOL_KEYS.reduce((acc, key) => {
        acc[key] = ALL_BETATHON_TEAMS.filter((t) => t.pool === key);
        return acc;
      }, {}),
    []
  );

  const activeTeams = poolData[activePool] || [];
  const activeMeta = POOL_META[activePool];
  const activeTheme = POOL_CLASS_MAP[activePool];

  const handleSelectPool = (key, shouldScrollCard = true) => {
    setActivePool(key);
    if (shouldScrollCard && fighterRefs.current[key] && window.innerWidth <= 640) {
      fighterRefs.current[key].scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  // On phone horizontal scroll-snap, auto-select whichever ninja settles nearest center
  const handleStageScroll = () => {
    if (window.innerWidth > 640 || !stageRef.current) return;
    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);

    scrollTimerRef.current = setTimeout(() => {
      const container = stageRef.current;
      if (!container) return;
      const centerX = container.scrollLeft + container.clientWidth / 2;
      let closestKey = activePool;
      let closestDist = Infinity;

      POOL_KEYS.forEach((key) => {
        const el = fighterRefs.current[key];
        if (!el) return;
        const elCenter = el.offsetLeft + el.offsetWidth / 2;
        const dist = Math.abs(elCenter - centerX);
        if (dist < closestDist) {
          closestDist = dist;
          closestKey = key;
        }
      });

      if (closestKey !== activePool) {
        setActivePool(closestKey);
      }
    }, 85);
  };

  return (
    <section id="pools" className={styles.poolWrapper}>
      <div className={styles.ambientGrid} aria-hidden="true" />

      <div className={styles.container}>
        {/* --- PART 1: CINEMATIC SECTION INTRODUCTION --- */}
        <motion.header
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.eyebrow}>
            THE TOURNAMENT ARENA / 4-POOL DIVISION
          </span>
          <h2 className={styles.title}>THE FOUR POOLS</h2>
          <p className={styles.subtitle}>
            Four clans. One battlefield. Top 1 winner from each pool advances to the Finals.
          </p>

          {/* Katana-inspired Ornamental Divider */}
          <div className={styles.katanaDivider} aria-hidden="true">
            <span className={styles.bladeLeft} />
            <span className={styles.tsubaCrest}>
              <Swords size={14} />
            </span>
            <span className={styles.bladeRight} />
          </div>
        </motion.header>

        {/* --- MOBILE QUICK COLOR SELECTOR BAR --- */}
        <div className={styles.mobileControls}>
          <div className={styles.mobileColorBar} role="tablist" aria-label="Select Pool Color">
            {POOL_KEYS.map((key) => {
              const meta = POOL_META[key];
              const theme = POOL_CLASS_MAP[key];
              const isSelected = activePool === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`${styles.colorPill} ${theme.pill} ${
                    isSelected ? theme.pillActive : ''
                  }`}
                  onClick={() => handleSelectPool(key, true)}
                >
                  <span className={styles.pillDot} />
                  <span>{meta.colorName}</span>
                </button>
              );
            })}
          </div>
          <div className={styles.swipePrompt}>
            <MoveHorizontal size={13} />
            <span>SWIPE CLANS LEFT OR RIGHT</span>
          </div>
        </div>

        {/* --- PART 2 & 3: 4-NINJA ARENA (SINGLE ROW ON LAPTOP, SWIPE ON PHONE) --- */}
        <div
          ref={stageRef}
          className={styles.arenaStage}
          onScroll={handleStageScroll}
        >
          {POOL_KEYS.map((key, index) => {
            const meta = POOL_META[key];
            const theme = POOL_CLASS_MAP[key];
            const isSelected = activePool === key;
            const motes = ENERGY_MOTES_BY_INDEX[index];

            return (
              <React.Fragment key={key}>
                <motion.div
                  ref={(el) => {
                    fighterRefs.current[key] = el;
                  }}
                  className={`${styles.fighterColumn} ${theme.fighter} ${
                    isSelected ? styles.fighterSelected : styles.fighterDimmed
                  }`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => handleSelectPool(key, true)}
                >
                  <div className={styles.characterFrame}>
                    <div
                      className={`${styles.auraBackdrop} ${theme.aura} ${
                        isSelected ? styles.auraActive : ''
                      }`}
                      aria-hidden="true"
                    />
                    {motes.map((mote, mIdx) => (
                      <span
                        key={mIdx}
                        className={`${styles.energyMote} ${theme.mote}`}
                        style={{
                          top: mote.top,
                          left: mote.left,
                          right: mote.right,
                          width: mote.size,
                          height: mote.size,
                          animationDelay: mote.delay,
                        }}
                        aria-hidden="true"
                      />
                    ))}
                    <motion.img
                      src={meta.image}
                      alt={meta.imageAlt}
                      className={styles.warriorImg}
                      animate={{ y: isSelected ? [-6, 6, -6] : [0, 3, 0] }}
                      transition={{
                        duration: 4.8 + index * 0.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                    <div className={theme.floorShadow} aria-hidden="true" />
                  </div>

                  <div className={styles.identityBlock}>
                    <span className={`${styles.poolCode} ${theme.poolCode}`}>
                      {meta.label}
                    </span>
                    <h3 className={styles.clanName}>{meta.clan}</h3>
                    <button
                      type="button"
                      className={`${styles.selectBtn} ${theme.btn} ${
                        isSelected ? theme.btnActive : ''
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectPool(key, true);
                      }}
                      aria-pressed={isSelected}
                    >
                      <span className={styles.btnAccentDot} />
                      <span>{meta.chooseText}</span>
                    </button>
                  </div>
                </motion.div>

                {index < POOL_KEYS.length - 1 && (
                  <div className={styles.vsColumn} aria-hidden="true">
                    <div className={styles.vsLine} />
                    <motion.div
                      className={styles.vsMedallion}
                      animate={{ scale: [1, 1.06, 1] }}
                      transition={{
                        duration: 2.8,
                        delay: index * 0.25,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      <span>VS</span>
                    </motion.div>
                    <div className={styles.vsLine} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* --- PART 4: TOURNAMENT SCROLL ROSTER OR SEALED STATE --- */}
        <div className={styles.rosterSection}>
          <AnimatePresence mode="wait">
            {!DISPLAY_FLAGS.POOLS || activeTeams.length === 0 ? (
              <motion.div
                key={`sealed-${activePool}`}
                className={`${styles.sealedScroll} ${activeTheme.sealed}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                <div className={styles.sealedIconWrap}>
                  <Lock size={18} />
                </div>
                <div className={styles.sealedText}>
                  <span className={styles.sealedKicker}>
                    {`${activeMeta.label} // ${activeMeta.clan}`}
                  </span>
                  <h4>{activeMeta.label} SQUADS SEALED</h4>
                  <p>
                    Competing teams for {activeMeta.label} will be revealed live after the
                    mentoring checkpoint on <strong>Monday, 7 December 2026</strong>.
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={`roster-${activePool}`}
                className={`${styles.scrollContainer} ${activeTheme.scroll}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <div className={styles.scrollHeader}>
                  <div className={styles.scrollHeaderLeft}>
                    <span className={styles.scrollDot} />
                    <span className={styles.scrollTitle}>
                      {`${activeMeta.label} — ${activeMeta.clan} ROSTER`}
                    </span>
                  </div>
                  <span className={styles.squadCount}>
                    {activeTeams.length} REGISTERED SQUADS
                  </span>
                </div>

                <div className={styles.rosterList}>
                  {activeTeams.map((team, idx) => (
                    <TeamScroll
                      key={team.id}
                      team={team}
                      pool={activePool}
                      index={idx}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Pools;
