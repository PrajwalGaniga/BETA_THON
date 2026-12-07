import React from 'react';
import { motion } from 'framer-motion';
import { normalizePoolKey } from '../../data/betathonTeams';
import styles from './TeamClanTablet.module.css';

const DEFAULT_LOGO = '/betathonteamlogo/default-team-logo.png';

const POOL_CLASS_MAP = {
  A: styles.poolA,
  B: styles.poolB,
  C: styles.poolC,
  D: styles.poolD,
};

const TeamClanTablet = ({ team, pool = 'A', index = 0 }) => {
  const poolKey = normalizePoolKey(pool);
  const poolClass = POOL_CLASS_MAP[poolKey] || styles.poolA;
  const membersText = Array.isArray(team.members)
    ? team.members.join(', ')
    : team.members || '';

  return (
    <motion.article
      className={`${styles.tabletWrapper} ${poolClass}`}
      initial={{ opacity: 0, y: 26, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        delay: index * 0.08,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className={styles.tabletCard}>
        {/* 3D Ornate Samurai Mask Frame Image (Background/Frame Only) */}
        <img
          src="/Ornate Samurai Mask Game Frame.png"
          alt=""
          aria-hidden="true"
          className={styles.frameImg}
          draggable={false}
        />

        {/* Subtle Pool-Colored Edge & Inner Rim Highlight */}
        <div className={styles.innerGlow} aria-hidden="true" />

        {/* Real HTML/CSS Content Overlaid Strictly Inside the Inner Parchment */}
        <div className={styles.innerContent}>
          {/* TOP: Clan Registration Label + Prominent Team Logo */}
          <div className={styles.topSection}>
            <span className={styles.clanLabel}>CLAN REGISTRATION</span>
            <div className={styles.logoRing}>
              <img
                src={team.logo || DEFAULT_LOGO}
                alt={`${team.name} logo`}
                className={styles.teamLogo}
                onError={(e) => {
                  e.target.src = DEFAULT_LOGO;
                }}
              />
            </div>
          </div>

          {/* MIDDLE: Team Name + Department Badge */}
          <div className={styles.middleSection}>
            <h4 className={styles.teamName}>{team.name}</h4>
            {team.dept && <span className={styles.deptBadge}>{team.dept}</span>}
          </div>

          {/* BOTTOM: Ornamental Divider + Squad Members */}
          <div className={styles.bottomSection}>
            <div className={styles.divider} aria-hidden="true">
              <span className={styles.dividerLine} />
              <span className={styles.dividerDiamond} />
              <span className={styles.dividerLine} />
            </div>
            <span className={styles.membersLabel}>SQUAD MEMBERS</span>
            {membersText && <p className={styles.membersText}>{membersText}</p>}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default TeamClanTablet;
