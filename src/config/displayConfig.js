// Central event-day display toggles for BETATHON 2026.
// Keep all flags `false` until each stage is ready to reveal.
export const DISPLAY_FLAGS = {
  ALL_TEAMS: true,         // true -> reveals all registered BETATHON squads above Pools
  PROBLEM_STATEMENT: true, // true -> plays Shuriken unseal motion graphic & shows Problem Statement
  POOLS: false,             // true -> reveals Pools A, B, C & D teams (logo, name, members)
  TOP_4: false,             // true -> decrypts Top 4 finalists (1 winner per pool) in Winners section
  WINNERS: false,           // true -> unlocks Podium & Grand Showdown in Winners section
};
