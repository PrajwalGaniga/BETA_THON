import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { normalizePoolKey } from '../../data/betathonTeams';
import styles from './TeamScroll.module.css';

const DEFAULT_LOGO = '/betathonteamlogo/default-team-logo.png';

const POOL_CLASS_MAP = {
  A: styles.poolA,
  B: styles.poolB,
  C: styles.poolC,
  D: styles.poolD,
};

const TeamScroll = ({ team, pool = 'A', index = 0 }) => {
  const poolKey = normalizePoolKey(pool);
  const poolClass = POOL_CLASS_MAP[poolKey] || styles.poolA;
  const membersText = Array.isArray(team.members)
    ? team.members.join(', ')
    : team.members || '';

  return (
    <motion.article
      className={`${styles.scrollFrame} ${poolClass}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: index * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.scrollInner}>
        {/* LEFT: Original Team Logo in Square Frame */}
        <div className={styles.logoFrame}>
          <img
            src={team.logo || DEFAULT_LOGO}
            alt={`${team.name} logo`}
            className={styles.teamLogo}
            onError={(e) => {
              e.target.src = DEFAULT_LOGO;
            }}
          />
        </div>

        {/* CENTER: Team Name, Department Badge & All Members */}
        <div className={styles.centerInfo}>
          <div className={styles.titleRow}>
            <h4 className={styles.teamName}>{team.name}</h4>
            {team.dept && <span className={styles.deptBadge}>{team.dept}</span>}
          </div>

          {membersText && <p className={styles.membersList}>{membersText}</p>}
        </div>

        {/* RIGHT: Subtle Ninja Seal / Verification Symbol */}
        <div className={styles.sealBadge} title="Verified Tournament Squad">
          <ShieldCheck size={17} />
        </div>
      </div>
    </motion.article>
  );
};

export default TeamScroll;
