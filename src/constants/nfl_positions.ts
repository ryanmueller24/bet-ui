export const NFL_POSITIONS_ABBREVIATIONS = [
  'QB',    // Quarterback
  'RB',    // Running Back
  'FB',    // Fullback
  'WR',    // Wide Receiver
  'TE',    // Tight End
  'OL',    // Offensive Line
  'C',     // Center
  'G',     // Guard
  'T',     // Tackle
  'DL',    // Defensive Line
  'DE',    // Defensive End
  'DT',    // Defensive Tackle
  'LB',    // Linebacker
  'OLB',   // Outside Linebacker
  'ILB',   // Inside Linebacker
  'DB',    // Defensive Back
  'CB',    // Cornerback
  'S',     // Safety
  'FS',    // Free Safety
  'SS',    // Strong Safety
  'PK',    // Place Kicker
  'K',     // Kicker
  'P',     // Punter
  'LS',    // Long Snapper
  'KR',    // Kick Returner
  'PR',    // Punt Returner
] as const;

export const NFL_POSITIONS = [
  'Quarterback',
  'Running Back',
  'Fullback',
  'Wide Receiver',
  'Tight End',
  'Offensive Line',
  'Offensive Tackle',
  'Center',
  'Guard',
  'Tackle',
  'Defensive Line',
  'Defensive End',
  'Defensive Tackle',
  'Linebacker',
  'Outside Linebacker',
  'Inside Linebacker',
  'Defensive Back',
  'Cornerback',
  'Safety',
  'Free Safety',
  'Strong Safety',
  'Long Snapper',
  'Place Kicker',
  'Kicker',
  'Punter',
  'Kick Returner',
  'Punt Returner',
] as const;

// Type for TypeScript
export type NFLPosition = typeof NFL_POSITIONS[number];

// Type for TypeScript
export type NFLPositionAbbreviation = typeof NFL_POSITIONS_ABBREVIATIONS[number];

// Grouped positions for better organization
export const POSITION_GROUPS_ABBREVIATIONS = {
  OFFENSE: ['QB', 'RB', 'FB', 'WR', 'TE', 'OL', 'C', 'G', 'T'],
  DEFENSE: ['DL', 'DE', 'DT', 'LB', 'OLB', 'ILB', 'DB', 'CB', 'S', 'FS', 'SS'],
  SPECIAL_TEAMS: ['K', 'P', 'LS', 'KR', 'PR', 'PK'],
} as const;

// Grouped positions for better organization
export const POSITION_GROUPS = {
  OFFENSE: ['Quarterback', 'Running Back', 'Fullback', 'Wide Receiver', 'Tight End', 'Offensive Line', 'Center', 'Guard', 'Tackle'],
  DEFENSE: ['Defensive Line', 'Defensive End', 'Defensive Tackle', 'Linebacker', 'Outside Linebacker', 'Inside Linebacker', 'Defensive Back', 'Cornerback', 'Safety', 'Free Safety', 'Strong Safety'],
  SPECIAL_TEAMS: ['Long Snapper', 'Kicker', 'Punter', 'Kick Returner', 'Punt Returner', 'Placekicker'],
} as const;
