import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Briefcase, Lock } from 'lucide-react';
import styles from './Pools.module.css';

const Pools = () => {
  const [activePool, setActivePool] = useState('A');

  // Teams for BETATHON 2026 will be populated on event day
  const poolData = {
    A: [],
    B: [],
  };

  const activeTeams = poolData[activePool];

  return (
    <section id="pools" className={styles.poolWrapper}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.tag}>PHASE 04 // CLASH OF SHADOWS</span>
          <h2 className={styles.title}>THE TWO POOLS</h2>
        </div>

        <motion.div
          className={styles.warContainer}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          {/* NINJA DUOS FACE-OFF */}
          <div className={styles.warHeader}>
            <div className={styles.duoArena}>
              <motion.img
                src="/pool-blue-duo.png"
                alt="Pool A Neon Blue Ninja Duo"
                className={`${styles.duoImg} ${styles.duoBlue} ${activePool === 'A' ? styles.duoActive : styles.duoDim}`}
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              />

              <div className={styles.vsBadge}>VS</div>

              <motion.img
                src="/pool-red-duo.png"
                alt="Pool B Crimson Shadow Ninja Duo"
                className={`${styles.duoImg} ${styles.duoRed} ${activePool === 'B' ? styles.duoActive : styles.duoDim}`}
                animate={{ y: [6, -6, 6] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            <h3>CHOOSE YOUR SIDE</h3>
          </div>

          {/* POOL TOGGLES */}
          <div className={styles.toggleContainer}>
            <button
              className={activePool === 'A' ? styles.activeBtn : styles.btn}
              onClick={() => setActivePool('A')}
            >
              POOL A (AZURE SHADOWS)
            </button>
            <button
              className={activePool === 'B' ? styles.activeBtnB : styles.btn}
              onClick={() => setActivePool('B')}
            >
              POOL B (CRIMSON SHADOWS)
            </button>
          </div>

          {/* TEAM GRID OR EVENT-DAY PLACEHOLDER */}
          {activeTeams.length === 0 ? (
            <motion.div
              key={`empty-${activePool}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={styles.emptyPoolCard}
            >
              <div className={styles.emptyIcon}>
                <Lock size={20} />
              </div>
              <h4>POOL {activePool} SQUADS SEALED</h4>
              <p>
                Competing teams for Pool {activePool} will be revealed live after the
                mentoring checkpoint on <strong>Monday, 7 December 2026</strong>.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={activePool}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className={styles.teamGrid}
            >
              {activeTeams.map((team) => (
                <div key={team.id} className={styles.teamCard}>
                  <div className={styles.cardHeader}>
                    <img
                      src={team.logo || '/team-logo/def-logo.jpg'}
                      alt="Logo"
                      className={styles.teamLogo}
                      onError={(e) => {
                        e.target.src = '/team-logo/def-logo.jpg';
                      }}
                    />
                    <div>
                      <h4>{team.name}</h4>
                      <span className={styles.deptTag}>
                        <Briefcase size={12} /> {team.dept}
                      </span>
                    </div>
                  </div>

                  <div className={styles.divider}></div>

                  <div className={styles.membersList}>
                    <span className={styles.memberLabel}>
                      <Users size={14} /> SQUAD:
                    </span>
                    <p>{team.members.join(', ')}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Pools;
