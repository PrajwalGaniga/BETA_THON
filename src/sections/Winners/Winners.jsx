import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Activity, Users, ShieldCheck, Lock, X, Sparkles } from 'lucide-react';
import { DISPLAY_FLAGS } from '../../config/displayConfig';
import TeamClanTablet from '../../components/TeamClanTablet/TeamClanTablet';
import styles from './Winners.module.css';

const DEFAULT_LOGO = '/alphathonteamlogo/def-logo.jpg';

const FUNNY_INTRO_WORDS = [
  'ALRIGHT',
  'SHINOBIS...',
  'NO',
  'MORE',
  'SPOILERS.',
  'TWO',
  'SQUADS',
  'LEFT.',
  'ONE',
  'CROWN.',
  'YES,',
  "IT'S",
  'TIME',
  'TO',
  'REVEAL',
  'THE',
  'FINAL',
  'WINNERS',
  'NOW!',
];

// Lightweight Web Audio API sound effects (no external /sounds/*.mp3 dependency required)
const playSynthSound = (type) => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    if (type === 'tick') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.12);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'bronze') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.3);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.38);
    } else if (type === 'boom') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.7);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.76);
    }
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
};

const Winners = () => {
  // --- CONTROLS ---
  const REVEAL_TOP_4 = DISPLAY_FLAGS.TOP_4;
  const REVEAL_PODIUM = DISPLAY_FLAGS.WINNERS;

  // 'idle' | 'top2_enter' | 'third_top' | 'intro_split' | 'countdown' | 'revealed'
  const [ceremonyPhase, setCeremonyPhase] = useState('idle');
  const [countDown, setCountDown] = useState(5);

  const winnerAudioRef = useRef(null);
  const timersRef = useRef([]);
  const countdownTimerRef = useRef(null);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
    if (countdownTimerRef.current) {
      clearInterval(countdownTimerRef.current);
      countdownTimerRef.current = null;
    }
  };

  useEffect(() => {
    winnerAudioRef.current = new Audio('/winners.mp3');
    winnerAudioRef.current.volume = 1.0;

    return () => {
      clearAllTimers();
      if (winnerAudioRef.current) {
        winnerAudioRef.current.pause();
        winnerAudioRef.current = null;
      }
    };
  }, []);

  // --- DATA (last year's alphathonteamlogo assets; hidden while TOP_4 / WINNERS are false) ---
  const finalists = {
    poolA: [
      {
        id: 'a1',
        name: 'Apex team',
        dept: 'CSE',
        members: ['Kushil bangera', 'Mazum', 'Tejas', 'Pramod'],
        logo: '/alphathonteamlogo/apex.jpeg',
      },
      {
        id: 'a2',
        name: 'Sloutions',
        dept: 'AIDS',
        members: ['M.Prajwal', 'K Mohammed Mudassir', 'Hithesh', 'Dhyan'],
        logo: '/alphathonteamlogo/sloution.jpeg',
      },
    ],
    poolB: [
      {
        id: 'b1',
        name: 'Vibe Coders',
        dept: 'ISE',
        members: ['Nishan', 'Shriharsha', 'Rohit', 'Mukta Ramadas Bhat'],
        logo: '/alphathonteamlogo/vibeCoder.jpeg',
      },
      {
        id: 'b2',
        name: 'DHAMAKA',
        dept: 'CSE',
        members: ['Abhishek Shrivastav', 'Manish G Suvarna', 'Dhanya M Kotian', 'KJ Harshini'],
        logo: '/alphathonteamlogo/DHARA.png',
      },
    ],
  };

  // Reveal order: 3rd Place (2 teams) -> simultaneous 2nd Place (Runner-Up) & 1st Place (Champion)
  const winners = {
    third: [
      {
        name: 'DHAMAKA',
        score: 98,
        logo: '/alphathonteamlogo/DHARA.png',
        members: 'Abhishek Shrivastav, Manish G Suvarna, Dhanya M Kotian, KJ Harshini',
        dept: 'CSE',
      },
      {
        name: 'Apex team',
        score: 85,
        logo: '/alphathonteamlogo/apex.jpeg',
        members: 'Kushil bangera, Mazum, Tejas, Pramod',
        dept: 'CSE',
      },
    ],
    second: {
      name: 'Vibe Coders',
      score: 96,
      logo: '/alphathonteamlogo/vibeCoder.jpeg',
      members: 'Nishan, Shriharsha, Rohit, Mukta Ramadas Bhat',
      dept: 'ISE',
    },
    first: {
      name: 'Sloutions',
      score: 89,
      logo: '/alphathonteamlogo/sloution.jpeg',
      members: 'M.Prajwal, K Mohammed Mudassir, Hithesh, Dhyan',
      dept: 'AIDS',
    },
  };

  const triggerEpicConfetti = () => {
    const duration = 5000;
    const end = Date.now() + duration;
    const interval = setInterval(() => {
      if (Date.now() > end) return clearInterval(interval);
      confetti({
        particleCount: 16,
        spread: 90,
        origin: { x: Math.random(), y: 0.42 },
        colors: ['#fbbf24', '#ffffff', '#ef3340'],
      });
    }, 105);
  };

  const handleStartCeremony = () => {
    clearAllTimers();

    if (winnerAudioRef.current) {
      winnerAudioRef.current.currentTime = 0;
      winnerAudioRef.current.play().catch(() => {});
    }

    // Phase 1 (0s): Full-screen Top-2 motion-graphic entrance + running scores
    setCeremonyPhase('top2_enter');

    // Phase 2 (1.2s): 3rd-place (2 teams) appear at the TOP for 10 seconds
    timersRef.current.push(
      setTimeout(() => {
        setCeremonyPhase('third_top');
        playSynthSound('bronze');
      }, 1200)
    );

    // Phase 3 (11.2s): 3rd-place cards split to LEFT & RIGHT wings + funny word-by-word intro
    timersRef.current.push(
      setTimeout(() => {
        setCeremonyPhase('intro_split');
      }, 11200)
    );

    // Phase 4 (16.5s): 5-second countdown (5 -> 1)
    timersRef.current.push(
      setTimeout(() => {
        setCeremonyPhase('countdown');
        let counter = 5;
        setCountDown(counter);
        playSynthSound('tick');

        countdownTimerRef.current = setInterval(() => {
          counter -= 1;
          if (counter > 0) {
            setCountDown(counter);
            playSynthSound('tick');
          } else {
            clearInterval(countdownTimerRef.current);
            countdownTimerRef.current = null;
            // Phase 5 (21.5s): Simultaneous reveal of 2nd & 1st place
            setCeremonyPhase('revealed');
            playSynthSound('boom');
            triggerEpicConfetti();
          }
        }, 1000);
      }, 16500)
    );
  };

  const handleExitCeremony = () => {
    clearAllTimers();
    if (winnerAudioRef.current) {
      winnerAudioRef.current.pause();
    }
    setCeremonyPhase('idle');
  };

  const isOverlayOpen = ceremonyPhase !== 'idle';
  const showThird =
    ceremonyPhase === 'third_top' ||
    ceremonyPhase === 'intro_split' ||
    ceremonyPhase === 'countdown' ||
    ceremonyPhase === 'revealed';
  const isThirdSplit =
    ceremonyPhase === 'intro_split' ||
    ceremonyPhase === 'countdown' ||
    ceremonyPhase === 'revealed';
  const isTop2Revealed = ceremonyPhase === 'revealed';

  return (
    <section id="winners" className={styles.wrapper}>
      <div className={styles.animatedBg}></div>

      {/* --- PHASE 1: TOP 4 FINALISTS --- */}
      <div className={styles.container}>
        <div className={styles.headerBox}>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className={styles.tag}>
            RESULTS // EVENT DAY
          </motion.div>
          <StaggeredTitle text="THE ELITE FINALISTS" />
          <p className={styles.subText}>
            {REVEAL_TOP_4
              ? 'The top 2 teams from each pool.'
              : 'Pending Event Day • Jury Decryption Unlocks Mon, Dec 7, 2026'}
          </p>
        </div>

        <div className={styles.poolSplit}>
          <div className={styles.poolColumn}>
            <div className={`${styles.duoStage} ${styles.duoStageBlue}`}>
              <div className={styles.duoAuraBlue} aria-hidden="true" />
              <motion.img
                src="/pool-blue-duo.png"
                alt="Pool A Azure Ninja Duo"
                className={styles.duoImg}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
            <div className={`${styles.poolHeader} ${styles.poolHeaderBlue}`}>
              <Users size={18} /> POOL A CHAMPIONS
            </div>
            <div className={styles.cardStack}>
              {finalists.poolA.map((team, i) => (
                <FinalistCard key={team.id} team={team} pool="A" isRevealed={REVEAL_TOP_4} delay={i * 0.1} />
              ))}
            </div>
          </div>

          <div className={styles.vsDivider}>
            <div className={styles.line}></div>
            <span className={styles.vsText}>VS</span>
            <div className={styles.line}></div>
          </div>

          <div className={styles.poolColumn}>
            <div className={`${styles.duoStage} ${styles.duoStageRed}`}>
              <div className={styles.duoAuraRed} aria-hidden="true" />
              <motion.img
                src="/pool-red-duo.png"
                alt="Pool B Crimson Ninja Duo"
                className={styles.duoImg}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
            <div className={`${styles.poolHeader} ${styles.poolHeaderRed}`}>
              <ShieldCheck size={18} /> POOL B CHAMPIONS
            </div>
            <div className={styles.cardStack}>
              {finalists.poolB.map((team, i) => (
                <FinalistCard key={team.id} team={team} pool="B" isRevealed={REVEAL_TOP_4} delay={0.2 + i * 0.1} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* --- PHASE 2: THE REAL BETA (SINGLE-CLICK CHOREOGRAPHED CEREMONY) --- */}
      <div className={styles.container}>
        <div className={styles.headerBoxAlpha}>
          <span className={styles.betaKicker}>CHAMPIONSHIP CORONATION // BETATHON 2026</span>
          <StaggeredTitle text="THE REAL BETA" isAlpha={true} />
        </div>

        {!REVEAL_PODIUM ? (
          <motion.div
            className={styles.lockedPodium}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className={styles.squadBackdrop}>
              <img
                src="/winners-squad.png"
                alt="Betathon Shadow Champions"
                className={styles.squadImg}
              />
              <div className={styles.squadFade}></div>
            </div>

            <div className={styles.scanner}></div>

            <div className={styles.verdictContent}>
              <div className={styles.verdictBadge}>
                <Lock size={15} />
                <span>FINAL STANDINGS SEALED</span>
              </div>
              <h3>AWAITING GRAND JURY VERDICT</h3>
              <p>
                The ultimate champions will be crowned live on{' '}
                <strong>Monday, 7 December 2026</strong>.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            className={styles.launchStage}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.crestTrio}>
              <img src="/winner-bronze-crest.png" alt="Bronze Crest" className={styles.trioSide} />
              <img src="/winner-gold-crest.png" alt="Gold Crest" className={styles.trioCenter} />
              <img src="/winner-silver-crest.png" alt="Silver Crest" className={styles.trioSide} />
            </div>

            <span className={styles.launchTag}>FINAL VERDICT READY</span>
            <h3 className={styles.launchTitle}>CROWN THE SHADOW CHAMPIONS</h3>
            <p className={styles.launchSub}>
              3rd Place squads, Runner-Up, and The Real Beta will be revealed in one live sequence.
            </p>

            <button
              type="button"
              className={styles.triggerBtn}
              onClick={handleStartCeremony}
            >
              <Sparkles size={18} />
              <span>REVEAL WINNERS</span>
            </button>
          </motion.div>
        )}
      </div>

      {/* --- FULL-SCREEN CHOREOGRAPHED WINNERS OVERLAY --- */}
      <AnimatePresence>
        {isOverlayOpen && (
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {ceremonyPhase === 'revealed' && (
              <motion.div
                className={styles.flash}
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 1.4, ease: 'circOut' }}
              />
            )}

            <button
              type="button"
              className={styles.exitOverlayBtn}
              onClick={handleExitCeremony}
              aria-label="Exit Winners Reveal"
            >
              <X size={18} />
              <span>EXIT</span>
            </button>

            <div
              className={`${styles.ceremonyStage} ${
                isThirdSplit ? styles.stageSplit : styles.stageStacked
              }`}
            >
              {/* TOP / LEFT-WING & RIGHT-WING 3RD PLACE BRONZE CARDS */}
              {showThird && (
                <>
                  <motion.div
                    layout
                    className={`${styles.thirdSlot} ${
                      isThirdSplit ? styles.thirdLeftWing : styles.thirdTopLeft
                    }`}
                    initial={{ opacity: 0, y: -28, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <BronzeCard team={winners.third[0]} compact={isThirdSplit} />
                  </motion.div>

                  <motion.div
                    layout
                    className={`${styles.thirdSlot} ${
                      isThirdSplit ? styles.thirdRightWing : styles.thirdTopRight
                    }`}
                    initial={{ opacity: 0, y: -28, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <BronzeCard team={winners.third[1]} compact={isThirdSplit} />
                  </motion.div>
                </>
              )}

              {/* CENTER: FUNNY STAGGERED WORD-BY-WORD INTRO OR COUNTDOWN */}
              <div className={styles.centerCallout}>
                <AnimatePresence mode="wait">
                  {ceremonyPhase === 'intro_split' && (
                    <motion.div
                      key="funny-intro"
                      className={styles.wordIntroBox}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 1.08 }}
                      transition={{ duration: 0.4 }}
                    >
                      {FUNNY_INTRO_WORDS.map((word, idx) => (
                        <motion.span
                          key={idx}
                          className={styles.introWord}
                          initial={{ opacity: 0, y: 18, scale: 0.85 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{
                            delay: idx * 0.16,
                            duration: 0.32,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          {word}
                        </motion.span>
                      ))}
                    </motion.div>
                  )}

                  {ceremonyPhase === 'countdown' && (
                    <motion.div
                      key={`cd-${countDown}`}
                      className={styles.countdownWrap}
                      initial={{ scale: 0.45, opacity: 0 }}
                      animate={{ scale: 1.15, opacity: 1 }}
                      exit={{ scale: 1.75, opacity: 0 }}
                      transition={{ duration: 0.42 }}
                    >
                      <span className={styles.countdownKicker}>CROWNING THE REAL BETA</span>
                      <div className={styles.countdownNumber}>{countDown}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* TOP-2 CARDS (RUNNER-UP SILVER & CHAMPION GOLD) */}
              <motion.div layout className={styles.top2Row}>
                <ShowdownPodiumCard
                  tier="silver"
                  crestSrc="/winner-silver-crest.png"
                  rankLabel="2ND PLACE // RUNNER-UP"
                  team={winners.second}
                  revealed={isTop2Revealed}
                  enterDelay={0.05}
                />

                <ShowdownPodiumCard
                  tier="gold"
                  crestSrc="/winner-gold-crest.png"
                  rankLabel="1ST PLACE // THE REAL BETA"
                  team={winners.first}
                  revealed={isTop2Revealed}
                  enterDelay={0.22}
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

// --- SUB COMPONENTS ---

const FinalistCard = ({ team, pool, isRevealed, delay }) =>
  isRevealed ? (
    <TeamClanTablet team={team} pool={pool} index={Math.round(delay * 10)} />
  ) : (
    <motion.div
      className={`${styles.glassCard} ${styles.lockedCard}`}
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ delay }}
    >
      <div className={styles.lockedContent}>
        <div className={`${styles.skeleton} ${styles.skeletonLogo}`}></div>
        <div className={styles.skeletonTextGroup}>
          <div className={`${styles.skeleton} ${styles.skeletonTitle}`}></div>
          <div className={`${styles.skeleton} ${styles.skeletonSub}`}></div>
        </div>
        <div className={styles.lockOverlay}>
          <Lock size={16} />
          <span>ENCRYPTED</span>
        </div>
      </div>
    </motion.div>
  );

const BronzeCard = ({ team, compact }) => (
  <div className={`${styles.bronzeCard} ${compact ? styles.bronzeCompact : ''}`}>
    <div className={styles.bronzeGlow} aria-hidden="true" />
    <div className={styles.bronzeRevealedBody}>
      <div className={styles.revealedTopBar}>
        <img
          src="/winner-bronze-crest.png"
          alt="3rd Place Bronze Crest"
          className={styles.miniCrest}
        />
        <span className={styles.tierLabelBronze}>3RD PLACE</span>
        <span className={styles.bronzeScorePill}>{team.score} PTS</span>
      </div>

      <div className={styles.bronzeTeamRow}>
        <img
          src={team.logo || DEFAULT_LOGO}
          alt={`${team.name} logo`}
          className={styles.podiumTeamLogo}
          onError={(e) => {
            e.target.src = DEFAULT_LOGO;
          }}
        />
        <div className={styles.podiumTeamMeta}>
          <div className={styles.podiumNameRow}>
            <h3>{team.name}</h3>
            {team.dept && <span className={styles.bronzeDept}>{team.dept}</span>}
          </div>
          {team.members && <p className={styles.podiumMembers}>{team.members}</p>}
        </div>
      </div>
    </div>
  </div>
);

const ShowdownPodiumCard = ({
  tier,
  crestSrc,
  rankLabel,
  team,
  revealed,
  enterDelay = 0,
}) => {
  const isGold = tier === 'gold';

  return (
    <motion.div
      className={`${styles.showdownCard} ${isGold ? styles.goldCard : styles.silverCard} ${
        isGold && revealed ? styles.goldWinnerPulse : ''
      }`}
      initial={{ y: 70, opacity: 0, scale: 0.86 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: enterDelay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.crestStage}>
        <div className={isGold ? styles.goldAura : styles.silverAura} aria-hidden="true" />
        <motion.img
          src={crestSrc}
          alt={rankLabel}
          className={isGold ? styles.goldCrestImg : styles.silverCrestImg}
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className={styles.tierHeader}>{rankLabel}</div>

      <div className={styles.showdownBody}>
        {revealed ? (
          <motion.div
            className={styles.revealedWinnerContent}
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={team.logo || DEFAULT_LOGO}
              alt={`${team.name} logo`}
              className={isGold ? styles.goldTeamLogo : styles.silverTeamLogo}
              onError={(e) => {
                e.target.src = DEFAULT_LOGO;
              }}
            />
            <div className={styles.winnerNameWrap}>
              <h2 className={styles.winnerName}>{team.name}</h2>
              {team.dept && (
                <span className={isGold ? styles.goldDept : styles.silverDept}>{team.dept}</span>
              )}
            </div>
            {team.members && <p className={styles.winnerMembers}>{team.members}</p>}
            <div className={isGold ? styles.goldScore : styles.silverScore}>
              <Counter target={team.score} /> <small>PTS</small>
            </div>
          </motion.div>
        ) : (
          <div className={styles.mysteryStage}>
            <div className={styles.mysteryIcon}>
              <Activity className={styles.pulseIcon} size={38} />
            </div>
            <p className={styles.mysteryStatus}>SCANNING FINAL SCORE</p>
            <div className={styles.scrambleScore}>
              <RandomScrambler />
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const StaggeredTitle = ({ text, isAlpha }) => (
  <div className={isAlpha ? styles.alphaTitle : styles.staggerTitle}>
    {text.split('').map((char, i) => (
      <motion.span
        key={i}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.05 }}
      >
        {char}
      </motion.span>
    ))}
  </div>
);

const Counter = ({ target }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!target) return;
    let start = 0;
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= target) clearInterval(timer);
    }, 18);
    return () => clearInterval(timer);
  }, [target]);
  return <span>{count}</span>;
};

const RandomScrambler = () => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setVal(Math.floor(Math.random() * 99)), 50);
    return () => clearInterval(t);
  }, []);
  return <span>{val}</span>;
};

export default Winners;
