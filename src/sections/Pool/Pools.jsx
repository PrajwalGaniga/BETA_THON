import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Swords } from 'lucide-react';
import { DISPLAY_FLAGS } from '../../config/displayConfig';
import TeamScroll from '../../components/TeamScroll/TeamScroll';
import styles from './Pools.module.css';

const AZURE_MOTES = [
  { top: '18%', left: '14%', delay: '0s', size: 6 },
  { top: '34%', right: '16%', delay: '0.9s', size: 5 },
  { top: '62%', left: '20%', delay: '1.6s', size: 4 },
  { top: '72%', right: '22%', delay: '0.4s', size: 6 },
];

const CRIMSON_MOTES = [
  { top: '20%', right: '14%', delay: '0.2s', size: 6 },
  { top: '36%', left: '16%', delay: '1.1s', size: 5 },
  { top: '60%', right: '20%', delay: '1.7s', size: 4 },
  { top: '74%', left: '22%', delay: '0.6s', size: 6 },
];

const Pools = () => {
  const [activePool, setActivePool] = useState('A');

  // Test data using last year's alphathonteamlogo assets (hidden while DISPLAY_FLAGS.POOLS is false).
  // Replace with actual BETATHON 2026 teams when ready.
  const poolData = {
    A: [
      {
        id: 1,
        name: 'Apex team',
        dept: 'CSE',
        members: ['Kushil bangera', 'Mazum', 'Tejas', 'Pramod'],
        logo: '/alphathonteamlogo/apex.jpeg',
      },
      {
        id: 3,
        name: 'Code Crushers',
        dept: 'CSD',
        members: ['SHRAVYA', 'Jaswin', 'Jothsna', 'Poorvitha'],
        logo: '/alphathonteamlogo/codeCrush.jpeg',
      },
      {
        id: 4,
        name: 'ByteCoders',
        dept: 'CSD',
        members: ['Sharanya', 'Spoorthi', 'Sharanya M', 'Rakshitha k'],
        logo: '/alphathonteamlogo/ByteCoder.jpeg',
      },
      {
        id: 5,
        name: 'Sloutions',
        dept: 'AIDS',
        members: ['M.Prajwal', 'K Mohammed Mudassir', 'Hithesh', 'Dhyan'],
        logo: '/alphathonteamlogo/sloution.jpeg',
      },
      {
        id: 11,
        name: 'Herolt - Spark',
        dept: 'CSE',
        members: ['Pavithra', 'Chithra', 'K M Khadar Shiyam', 'Kaup Mohammad Afreed'],
        logo: '/alphathonteamlogo/herolt.jpeg',
      },
      {
        id: 12,
        name: 'Blinders',
        dept: 'CSD',
        members: ['Srujan S S', 'Sachin Gaonkar', 'Naman S', 'Shashank'],
        logo: '/alphathonteamlogo/blinders.jpeg',
      },
    ],
    B: [
      {
        id: 6,
        name: 'Vibe Coders',
        dept: 'ISE',
        members: ['Nishan', 'Shriharsha', 'Rohit', 'Mukta Ramadas Bhat'],
        logo: '/alphathonteamlogo/vibeCoder.jpeg',
      },
      {
        id: 8,
        name: 'DHAMAKA',
        dept: 'CSE',
        members: ['Abhishek Shrivastav', 'Manish G Suvarna', 'Dhanya M Kotian', 'KJ Harshini'],
        logo: '/alphathonteamlogo/DHARA.png',
      },
      {
        id: 9,
        name: 'CODECRAZE',
        dept: 'ISE',
        members: ['Varshini', 'BS Rakshita', 'Harshini PK', 'Swathi'],
        logo: '/alphathonteamlogo/codeCraze.jpeg',
      },
      {
        id: 10,
        name: 'Tech tirans',
        dept: 'ISE',
        members: ['Arpitha', 'Krithi', 'Muktha'],
        logo: '/alphathonteamlogo/tech.jpeg',
      },
      {
        id: 2,
        name: 'CodeZilla',
        dept: 'CSD',
        members: ['Shrinidhi Anchan', 'Shishir R Kulal', 'Ajay U Bangera', 'C Jeevesh'],
        logo: '/alphathonteamlogo/codezilla.png',
      },
    ],
  };

  const activeTeams = poolData[activePool];
  const isAzure = activePool === 'A';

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
            THE TOURNAMENT ARENA / TEAM DIVISION
          </span>
          <h2 className={styles.title}>THE TWO POOLS</h2>
          <p className={styles.subtitle}>
            Two sides. One battlefield. Choose your allegiance.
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

        {/* --- PART 2 & 3: 3D NINJA WARRIOR ARENA & POOL SELECTION --- */}
        <div className={styles.arenaStage}>
          {/* POOL A — AZURE SHADOWS */}
          <motion.div
            className={`${styles.fighterColumn} ${styles.fighterAzure} ${
              isAzure ? styles.fighterSelected : styles.fighterDimmed
            }`}
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setActivePool('A')}
          >
            <div className={styles.characterFrame}>
              <div
                className={`${styles.auraBackdrop} ${styles.auraAzure} ${
                  isAzure ? styles.auraActive : ''
                }`}
                aria-hidden="true"
              />
              {AZURE_MOTES.map((mote, idx) => (
                <span
                  key={idx}
                  className={`${styles.energyMote} ${styles.moteAzure}`}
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
                src="/pool-azure-ninja.png"
                alt="Pool A Azure Shadows 3D Ninja Warrior"
                className={styles.warriorImg}
                animate={{ y: isAzure ? [-6, 6, -6] : [0, 3, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
              <div className={styles.floorShadowAzure} aria-hidden="true" />
            </div>

            <div className={styles.identityBlock}>
              <span className={`${styles.poolCode} ${styles.poolCodeAzure}`}>
                POOL A
              </span>
              <h3 className={styles.clanName}>AZURE SHADOWS</h3>
              <button
                type="button"
                className={`${styles.selectBtn} ${styles.btnAzure} ${
                  isAzure ? styles.btnAzureActive : ''
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePool('A');
                }}
                aria-pressed={isAzure}
              >
                <span className={styles.btnAccentDot} />
                <span>CHOOSE AZURE</span>
              </button>
            </div>
          </motion.div>

          {/* CENTER VS CREST */}
          <div className={styles.vsColumn} aria-hidden="true">
            <div className={styles.vsLine} />
            <motion.div
              className={styles.vsMedallion}
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span>VS</span>
            </motion.div>
            <div className={styles.vsLine} />
          </div>

          {/* POOL B — CRIMSON SHADOWS */}
          <motion.div
            className={`${styles.fighterColumn} ${styles.fighterCrimson} ${
              !isAzure ? styles.fighterSelected : styles.fighterDimmed
            }`}
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setActivePool('B')}
          >
            <div className={styles.characterFrame}>
              <div
                className={`${styles.auraBackdrop} ${styles.auraCrimson} ${
                  !isAzure ? styles.auraActive : ''
                }`}
                aria-hidden="true"
              />
              {CRIMSON_MOTES.map((mote, idx) => (
                <span
                  key={idx}
                  className={`${styles.energyMote} ${styles.moteCrimson}`}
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
                src="/pool-crimson-ninja.png"
                alt="Pool B Crimson Shadows 3D Kunoichi Warrior"
                className={styles.warriorImg}
                animate={{ y: !isAzure ? [-6, 6, -6] : [0, 3, 0] }}
                transition={{
                  duration: 5.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
              <div className={styles.floorShadowCrimson} aria-hidden="true" />
            </div>

            <div className={styles.identityBlock}>
              <span className={`${styles.poolCode} ${styles.poolCodeCrimson}`}>
                POOL B
              </span>
              <h3 className={styles.clanName}>CRIMSON SHADOWS</h3>
              <button
                type="button"
                className={`${styles.selectBtn} ${styles.btnCrimson} ${
                  !isAzure ? styles.btnCrimsonActive : ''
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePool('B');
                }}
                aria-pressed={!isAzure}
              >
                <span className={styles.btnAccentDot} />
                <span>CHOOSE CRIMSON</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* --- PART 4: TOURNAMENT SCROLL ROSTER OR SEALED STATE --- */}
        <div className={styles.rosterSection}>
          <AnimatePresence mode="wait">
            {!DISPLAY_FLAGS.POOLS || activeTeams.length === 0 ? (
              <motion.div
                key={`sealed-${activePool}`}
                className={`${styles.sealedScroll} ${
                  isAzure ? styles.sealedAzure : styles.sealedCrimson
                }`}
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
                    {isAzure ? 'POOL A // AZURE SHADOWS' : 'POOL B // CRIMSON SHADOWS'}
                  </span>
                  <h4>POOL {activePool} SQUADS SEALED</h4>
                  <p>
                    Competing teams for Pool {activePool} will be revealed live after the
                    mentoring checkpoint on <strong>Monday, 7 December 2026</strong>.
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={`roster-${activePool}`}
                className={`${styles.scrollContainer} ${
                  isAzure ? styles.scrollAzure : styles.scrollCrimson
                }`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <div className={styles.scrollHeader}>
                  <div className={styles.scrollHeaderLeft}>
                    <span className={styles.scrollDot} />
                    <span className={styles.scrollTitle}>
                      {isAzure
                        ? 'POOL A — AZURE SHADOWS ROSTER'
                        : 'POOL B — CRIMSON SHADOWS ROSTER'}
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
