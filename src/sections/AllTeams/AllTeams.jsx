import React from 'react';
import { motion } from 'framer-motion';
import { Users, Lock, ArrowRight } from 'lucide-react';
import { DISPLAY_FLAGS } from '../../config/displayConfig';
import { ALL_BETATHON_TEAMS, DEFAULT_TEAM_LOGO } from '../../data/betathonTeams';
import styles from './AllTeams.module.css';

const AllTeams = () => {
  return (
    <section id="teams" className={styles.wrapper}>
      <div className={styles.container}>
        <motion.header
          className={styles.header}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className={styles.eyebrow}>
            BETATHON 2026 // REGISTERED CONTENDERS
          </span>
          <h2 className={styles.title}>ALL REGISTERED SQUADS</h2>
          <p className={styles.subtitle}>
            Every team entering the 6-hour Shadow Arena before pool division.
          </p>
        </motion.header>

        {!DISPLAY_FLAGS.ALL_TEAMS ? (
          <motion.div
            className={styles.sealedBox}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div className={styles.sealedIcon}>
              <Lock size={18} />
            </div>
            <div>
              <span className={styles.sealedKicker}>ROSTER STATUS // LOCKED</span>
              <h4>REGISTERED SQUADS SEALED</h4>
              <p>
                Competing teams will be unveiled prior to the arena kickoff on{' '}
                <strong>Monday, 7 December 2026</strong>.
              </p>
            </div>
          </motion.div>
        ) : (
          <>
            <div className={styles.metaBar}>
              <span className={styles.countPill}>
                <Users size={14} />
                <span>{ALL_BETATHON_TEAMS.length} SQUADS REGISTERED</span>
              </span>
              <span className={styles.swipeHint}>
                <span>SWIPE TO EXPLORE</span>
                <ArrowRight size={13} />
              </span>
            </div>

            <div className={styles.teamsGrid}>
              {ALL_BETATHON_TEAMS.map((team, idx) => (
                <motion.article
                  key={team.id}
                  className={styles.teamCard}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ delay: Math.min(idx * 0.025, 0.35), duration: 0.38 }}
                >
                  <div className={styles.cardTop}>
                    <div className={styles.logoWrap}>
                      <img
                        src={team.logo || DEFAULT_TEAM_LOGO}
                        alt={`${team.name} logo`}
                        className={styles.teamLogo}
                        loading="lazy"
                        onError={(e) => {
                          e.target.src = DEFAULT_TEAM_LOGO;
                        }}
                      />
                    </div>
                    <div className={styles.titleBlock}>
                      <h3 className={styles.teamName}>{team.name}</h3>
                      <span className={styles.deptBadge}>{team.dept}</span>
                    </div>
                  </div>

                  <div className={styles.cardDivider} aria-hidden="true" />

                  <div className={styles.membersBlock}>
                    <span className={styles.membersLabel}>SQUAD MEMBERS</span>
                    <p className={styles.membersList}>{team.members.join(', ')}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default AllTeams;
