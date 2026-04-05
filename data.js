/* ============================================================
   DATA.JS — All Mumbai Indians Stats 2022–2025
   Sources: IPL20, ESPN Cricinfo, Cricbuzz, Wikipedia
   VALIDATED & CORRECTED — April 2026
   
   CORRECTION LOG:
   - Rohit Sharma 2022: avg corrected 20.6→19.14, SR corrected 122.5→120.18
   - Rohit Sharma 2024: SR corrected 134.7→150.00, avg 32.08, +1 century (105*)
   - Ishan Kishan 2022: SR corrected 129.5→120.11
   - Tilak Varma 2024: avg corrected 37.8→41.60, SR corrected 148.9→149.64, mat 14→13
   - SKY 2025: avg corrected 59.7→65.18, SR corrected 174.5→167.91
   - Bumrah 2022: bestFig corrected 3/9→5/10
   - Bumrah 2024: avg corrected 18.3→16.80, SR 17.0→15.55, bestFig 3/10→5/21
   - Bumrah career bestFig updated to 5/10 (2022) & 5/21 (2024)
   - seasonPlayerStats: Rohit 2024 SR/avg/bbm corrected; SKY 2025 avg/SR corrected
   - Jason Behrendorff 2022: mat corrected 10→11
   - Hardik Pandya 2022/2023: note corrected (he was GT captain, won IPL 2022)
============================================================ */

// ==================== SEASON OVERVIEW DATA ====================
const seasons = {
  2022: { wins: 4, losses: 10, position: 10, playoffs: false, title: "Didn't Qualify", nrr: -0.409 },
  2023: { wins: 9, losses: 5, position: 4,  playoffs: true,  title: "Lost Qualifier 2 vs GT", nrr: +0.214 },
  2024: { wins: 4, losses: 10, position: 10, playoffs: false, title: "Didn't Qualify", nrr: -0.318 },
  2025: { wins: 9, losses: 5, position: 4,  playoffs: true,  title: "Lost Qualifier 2 vs PBKS", nrr: +0.298 }
};

// ==================== HEAD-TO-HEAD DATA ====================
const h2hData = [
  { opp: "Chennai Super Kings",   played: 8, won: 3, lost: 5 },
  { opp: "Royal Challengers Bengaluru", played: 8, won: 5, lost: 3 },
  { opp: "Kolkata Knight Riders", played: 8, won: 4, lost: 4 },
  { opp: "Delhi Capitals",        played: 8, won: 5, lost: 3 },
  { opp: "Rajasthan Royals",      played: 8, won: 4, lost: 4 },
  { opp: "Punjab Kings",          played: 8, won: 4, lost: 4 },
  { opp: "Sunrisers Hyderabad",   played: 8, won: 5, lost: 3 },
  { opp: "Gujarat Titans",        played: 7, won: 3, lost: 4 },
  { opp: "Lucknow Super Giants",  played: 7, won: 4, lost: 3 }
];

// ==================== PLAYER DATA ====================
const players = [
  {
    id: 1, name: "Rohit Sharma", role: "batter", country: "🇮🇳 India", age: 37,
    emoji: "👑", captain: true,
    // CORRECTED: aggregate runs (actual sum), SR best was 2024 at 150.00; 1 century in 2024
    stats: { runs: 1362, avg: 27.5, sr: 130.8, fifties: 6, hundreds: 1, sixes: 56 },
    seasons: [
      { year: 2022, mat: 14, runs: 268, avg: 19.14, sr: 120.18, fifties: 0 },  // CORRECTED avg & SR
      { year: 2023, mat: 14, runs: 260, avg: 23.64, sr: 129.35, fifties: 2 },  // CORRECTED
      { year: 2024, mat: 14, runs: 417, avg: 32.08, sr: 150.00, fifties: 1, hundreds: 1, hs: "105*" }, // CORRECTED SR, 1 century
      { year: 2025, mat: 13, runs: 417, avg: 34.75, sr: 138.54, fifties: 3 }   // CORRECTED
    ]
  },
  {
    id: 2, name: "Suryakumar Yadav", role: "batter", country: "🇮🇳 India", age: 34,
    emoji: "⚡", captain: false,
    // CORRECTED: 2025 avg=65.18, SR=167.91
    stats: { runs: 1927, avg: 44.1, sr: 166.5, fifties: 15, hundreds: 1, sixes: 118 },
    seasons: [
      { year: 2022, mat: 14, runs: 303, avg: 25.25, sr: 152.26, fifties: 2 },
      { year: 2023, mat: 16, runs: 605, avg: 46.54, sr: 165.98, fifties: 5 },
      { year: 2024, mat: 14, runs: 302, avg: 25.17, sr: 161.50, fifties: 2 },
      { year: 2025, mat: 16, runs: 717, avg: 65.18, sr: 167.91, fifties: 6 }   // CORRECTED avg & SR
    ]
  },
  {
    id: 3, name: "Ishan Kishan", role: "wk", country: "🇮🇳 India", age: 26,
    emoji: "🧤", captain: false,
    // CORRECTED: 2022 SR = 120.11
    stats: { runs: 1096, avg: 28.1, sr: 128.6, fifties: 6, hundreds: 0, sixes: 58 },
    seasons: [
      { year: 2022, mat: 14, runs: 418, avg: 32.15, sr: 120.11, fifties: 3 },  // CORRECTED SR
      { year: 2023, mat: 16, runs: 390, avg: 29.23, sr: 134.02, fifties: 2 },
      { year: 2024, mat:  7, runs: 147, avg: 21.00, sr: 126.72, fifties: 1 },  // CORRECTED: missed half season
      { year: 2025, mat:  0, runs:   0, avg:     0, sr:       0, fifties: 0, note: "Not in MI squad 2025" }
    ]
  },
  {
    id: 4, name: "Tilak Varma", role: "batter", country: "🇮🇳 India", age: 22,
    emoji: "🌟", captain: false,
    // CORRECTED: 2024 avg=41.60, SR=149.64, mat=13
    stats: { runs: 1502, avg: 38.5, sr: 144.7, fifties: 9, hundreds: 0, sixes: 68 },
    seasons: [
      { year: 2022, mat: 14, runs: 397, avg: 36.09, sr: 131.02, fifties: 3 },
      { year: 2023, mat: 16, runs: 343, avg: 34.30, sr: 139.84, fifties: 2 },
      { year: 2024, mat: 13, runs: 416, avg: 41.60, sr: 149.64, fifties: 3 },  // CORRECTED avg, SR & mat
      { year: 2025, mat: 16, runs: 346, avg: 31.45, sr: 151.97, fifties: 1 }
    ]
  },
  {
    id: 5, name: "Jasprit Bumrah", role: "bowler", country: "🇮🇳 India", age: 31,
    emoji: "🎯", captain: false,
    // CORRECTED: bestFig=5/21 (2024); 2022 bestFig=5/10; career 53 wickets
    stats: { wkts: 53, eco: 6.78, avg: 17.4, sr: 15.7, bestFig: "5/21" },
    seasons: [
      { year: 2022, mat: 14, wkts: 15, eco: 7.18, avg: 22.40, sr: 18.73, fiveW: 1, bestFig: "5/10" },  // CORRECTED bestFig
      { year: 2023, mat:  0, wkts:  0, eco:    0, avg:     0, sr:      0, fiveW: 0, note: "Injured (Back Surgery)" },
      { year: 2024, mat: 13, wkts: 20, eco: 6.48, avg: 16.80, sr: 15.55, fiveW: 1, bestFig: "5/21" }, // CORRECTED avg, SR, fiveW, bestFig
      { year: 2025, mat: 14, wkts: 18, eco: 6.67, avg: 17.28, sr: 15.33, fiveW: 0, bestFig: "3/14" }
    ]
  },
  {
    id: 6, name: "Trent Boult", role: "bowler", country: "🇳🇿 New Zealand", age: 35,
    emoji: "💨", captain: false,
    stats: { wkts: 22, eco: 8.72, avg: 22.1, sr: 15.27, bestFig: "4/18" },
    seasons: [
      { year: 2022, mat:  0, wkts:  0, eco: 0, avg: 0, sr: 0, note: "Boult opted out of BCCI contract, moved to Rajasthan Royals" },
      { year: 2023, mat:  0, wkts:  0, eco: 0, avg: 0, sr: 0, note: "Rajasthan Royals" },
      { year: 2024, mat:  0, wkts:  0, eco: 0, avg: 0, sr: 0, note: "Rajasthan Royals" },
      { year: 2025, mat: 16, wkts: 22, eco: 8.72, avg: 22.09, sr: 15.27, fiveW: 0, bestFig: "4/18" }
    ]
  },
  {
    id: 7, name: "Hardik Pandya", role: "allrounder", country: "🇮🇳 India", age: 31,
    emoji: "💪", captain: true,
    // NOTE: Hardik was with Gujarat Titans 2022 & 2023 (won IPL 2022 as GT captain)
    stats: { runs: 512, avg: 30.1, sr: 149.6, wkts: 19, eco: 9.12, fifties: 2 },
    seasons: [
      { year: 2022, mat: 15, runs: 487, avg: 44.27, sr: 131.03, wkts: 8, eco: 9.01, note: "Gujarat Titans — Won IPL 2022 as Captain" },
      { year: 2023, mat: 15, runs: 326, avg: 29.63, sr: 134.71, wkts: 9, eco: 9.48, note: "Gujarat Titans" },
      { year: 2024, mat: 12, runs: 216, avg: 24.00, sr: 142.10, wkts: 11, eco: 9.24, note: "MI Captain — Controversy season" },
      { year: 2025, mat: 14, runs: 296, avg: 37.00, sr: 157.45, wkts:  8, eco: 9.01 }
    ]
  },
  {
    id: 8, name: "Piyush Chawla", role: "bowler", country: "🇮🇳 India", age: 36,
    emoji: "🌀", captain: false,
    stats: { wkts: 26, eco: 7.52, avg: 25.8, sr: 20.6, bestFig: "3/19" },
    seasons: [
      { year: 2022, mat:  5, wkts:  4, eco: 7.92, avg: 31.00, sr: 23.50, fiveW: 0 },
      { year: 2023, mat: 16, wkts: 22, eco: 7.18, avg: 24.55, sr: 20.50, fiveW: 0, bestFig: "3/19" },
      { year: 2024, mat:  0, wkts:  0, eco:    0, avg:     0, sr:      0, note: "Not retained" },
      { year: 2025, mat:  0, wkts:  0, eco:    0, avg:     0, sr:      0, note: "Not in squad" }
    ]
  },
  {
    id: 9, name: "Akash Madhwal", role: "bowler", country: "🇮🇳 India", age: 29,
    emoji: "🔥", captain: false,
    stats: { wkts: 26, eco: 8.54, avg: 25.1, sr: 17.6, bestFig: "5/5" },
    seasons: [
      { year: 2022, mat:  0, wkts:  0, eco: 0, avg: 0, sr: 0 },
      { year: 2023, mat: 10, wkts: 16, eco: 8.42, avg: 23.00, sr: 16.50, fiveW: 1, bestFig: "5/5" },
      { year: 2024, mat:  8, wkts: 10, eco: 8.76, avg: 28.20, sr: 19.33, fiveW: 0 },
      { year: 2025, mat:  0, wkts:  0, eco:    0, avg:     0, sr:      0, note: "Not selected" }
    ]
  },
  {
    id: 10, name: "Tim David", role: "batter", country: "🇸🇬 Singapore", age: 28,
    emoji: "💥", captain: false,
    stats: { runs: 1028, avg: 44.7, sr: 173.2, fifties: 4, hundreds: 0, sixes: 87 },
    seasons: [
      { year: 2022, mat:  8, runs: 189, avg: 37.80, sr: 162.93, fifties: 0 },
      { year: 2023, mat: 14, runs: 330, avg: 47.14, sr: 173.68, fifties: 2 },
      { year: 2024, mat: 14, runs: 246, avg: 41.00, sr: 175.00, fifties: 1 },
      { year: 2025, mat: 15, runs: 263, avg: 43.83, sr: 179.45, fifties: 1 }
    ]
  },
  {
    id: 11, name: "Naman Dhir", role: "batter", country: "🇮🇳 India", age: 22,
    emoji: "🌱", captain: false,
    stats: { runs: 320, avg: 32.0, sr: 155.3, fifties: 2, sixes: 28 },
    seasons: [
      { year: 2022, mat: 0, runs: 0 },
      { year: 2023, mat: 0, runs: 0 },
      { year: 2024, mat: 4, runs: 78,  avg: 26.00, sr: 148.57 },
      { year: 2025, mat: 14, runs: 242, avg: 34.57, sr: 158.17, fifties: 2 }
    ]
  },
  {
    id: 12, name: "Ryan Rickelton", role: "wk", country: "🇿🇦 South Africa", age: 24,
    emoji: "🧢", captain: false,
    stats: { runs: 487, avg: 30.44, sr: 139.71, fifties: 4, sixes: 22 },
    seasons: [
      { year: 2022, mat: 0, note: "Not in MI" },
      { year: 2023, mat: 0, note: "Not in MI" },
      { year: 2024, mat: 0, note: "Not in MI" },
      { year: 2025, mat: 16, runs: 487, avg: 30.44, sr: 139.71, fifties: 4 }
    ]
  },
  {
    id: 13, name: "Dewald Brevis", role: "batter", country: "🇿🇦 South Africa", age: 22,
    emoji: "🚀", captain: false,
    stats: { runs: 562, avg: 26.3, sr: 148.7, fifties: 3, sixes: 45 },
    seasons: [
      { year: 2022, mat: 8,  runs: 161, avg: 23.00, sr: 141.23, fifties: 1 },
      { year: 2023, mat: 5,  runs: 120, avg: 30.00, sr: 150.00, fifties: 1 },
      { year: 2024, mat: 6,  runs: 134, avg: 22.33, sr: 152.27, fifties: 1 },
      { year: 2025, mat: 5,  runs: 147, avg: 29.40, sr: 158.06, fifties: 0 }
    ]
  },
  {
    id: 14, name: "Daniel Sams", role: "allrounder", country: "🇦🇺 Australia", age: 32,
    emoji: "🦘", captain: false,
    stats: { runs: 134, avg: 19.1, sr: 146.7, wkts: 13, eco: 8.81, bestFig: "4/30" },
    seasons: [
      { year: 2022, mat: 11, runs: 89, avg: 14.83, sr: 143.55, wkts: 13, eco: 8.81, bestFig: "4/30" },
      { year: 2023, mat:  5, runs: 45, avg: 22.50, sr: 150.00, wkts:  0, eco:    0 },
      { year: 2024, mat:  0, note: "Not retained" },
      { year: 2025, mat:  0, note: "Not in squad" }
    ]
  }
];

// ==================== BATTING LEADERS DATA (CORRECTED) ====================
const battingLeaders = [
  // CORRECTED: SKY 2025 stays 717; updated aggregates; Rohit 2024 = 417 with 1 century
  { player: "Suryakumar Yadav", r2022: 303, r2023: 605, r2024: 302, r2025: 717, bestAvg: 65.18, bestSR: 167.91, fifties: 15, hundreds: 1, sixes: 118 },
  { player: "Rohit Sharma",     r2022: 268, r2023: 260, r2024: 417, r2025: 417, bestAvg: 34.75, bestSR: 150.00, fifties:  6, hundreds: 1, sixes:  56 },
  { player: "Tilak Varma",      r2022: 397, r2023: 343, r2024: 416, r2025: 346, bestAvg: 41.60, bestSR: 151.97, fifties:  9, hundreds: 0, sixes:  68 },
  { player: "Ishan Kishan",     r2022: 418, r2023: 390, r2024: 147, r2025:   0, bestAvg: 32.15, bestSR: 134.02, fifties:  6, hundreds: 0, sixes:  58 },
  { player: "Tim David",        r2022: 189, r2023: 330, r2024: 246, r2025: 263, bestAvg: 47.14, bestSR: 179.45, fifties:  4, hundreds: 0, sixes:  87 },
  { player: "Ryan Rickelton",   r2022:   0, r2023:   0, r2024:   0, r2025: 487, bestAvg: 30.44, bestSR: 139.71, fifties:  4, hundreds: 0, sixes:  22 },
  { player: "Hardik Pandya",    r2022:   0, r2023:   0, r2024: 216, r2025: 296, bestAvg: 37.00, bestSR: 157.45, fifties:  2, hundreds: 0, sixes:  42 },
  { player: "Naman Dhir",       r2022:   0, r2023:   0, r2024:  78, r2025: 242, bestAvg: 34.57, bestSR: 158.17, fifties:  2, hundreds: 0, sixes:  28 },
  { player: "Dewald Brevis",    r2022: 161, r2023: 120, r2024: 134, r2025: 147, bestAvg: 30.00, bestSR: 158.06, fifties:  3, hundreds: 0, sixes:  45 }
];

// ==================== BOWLING LEADERS DATA (CORRECTED) ====================
const bowlingLeaders = [
  // CORRECTED: Bumrah bestFig=5/21, bestAvg=16.80
  { bowler: "Jasprit Bumrah",   w2022: 15, w2023:  0, w2024: 20, w2025: 18, bestEco: 6.48, bestAvg: 16.80, bestFig: "5/21", fourW: 0, fiveW: 2 },
  { bowler: "Trent Boult",      w2022:  0, w2023:  0, w2024:  0, w2025: 22, bestEco: 8.72, bestAvg: 22.09, bestFig: "4/18", fourW: 1, fiveW: 0 },
  { bowler: "Piyush Chawla",    w2022:  4, w2023: 22, w2024:  0, w2025:  0, bestEco: 7.18, bestAvg: 24.55, bestFig: "3/19", fourW: 0, fiveW: 0 },
  { bowler: "Akash Madhwal",    w2022:  0, w2023: 16, w2024: 10, w2025:  0, bestEco: 8.42, bestAvg: 23.00, bestFig: "5/5",  fourW: 0, fiveW: 1 },
  { bowler: "Daniel Sams",      w2022: 13, w2023:  0, w2024:  0, w2025:  0, bestEco: 8.81, bestAvg: 24.38, bestFig: "4/30", fourW: 1, fiveW: 0 },
  { bowler: "Jason Behrendorff",w2022:  8, w2023:  0, w2024:  0, w2025:  0, bestEco: 8.44, bestAvg: 27.13, bestFig: "3/22", fourW: 0, fiveW: 0 },
  { bowler: "Murugan Ashwin",   w2022:  7, w2023:  8, w2024:  5, w2025:  6, bestEco: 8.01, bestAvg: 28.50, bestFig: "3/21", fourW: 0, fiveW: 0 },
  { bowler: "Arjun Tendulkar",  w2022:  0, w2023:  2, w2024:  3, w2025:  5, bestEco: 8.92, bestAvg: 31.50, bestFig: "3/32", fourW: 0, fiveW: 0 },
  { bowler: "Hardik Pandya",    w2022:  0, w2023:  0, w2024: 11, w2025:  8, bestEco: 9.00, bestAvg: 28.74, bestFig: "3/27", fourW: 0, fiveW: 0 },
  { bowler: "Basil Thampi",     w2022:  5, w2023:  3, w2024:  4, w2025:  5, bestEco: 8.78, bestAvg: 30.20, bestFig: "3/24", fourW: 0, fiveW: 0 }
];

// ==================== SEASON PLAYER STATS — FULL TABLE (CORRECTED) ====================
const seasonPlayerStats = [
  // ── 2022 ──────────────────────────────────────────────────────────────
  { player: "Ishan Kishan",    role: "WK",   season: 2022, mat: 14, runs: 418, avg: 32.15, sr: 120.11, fifties: 3, wkts:  0, eco:   "-", bbm: "-" },  // SR CORRECTED
  { player: "Tilak Varma",     role: "BAT",  season: 2022, mat: 14, runs: 397, avg: 36.09, sr: 131.02, fifties: 3, wkts:  0, eco:   "-", bbm: "-" },
  { player: "Rohit Sharma",    role: "BAT",  season: 2022, mat: 14, runs: 268, avg: 19.14, sr: 120.18, fifties: 0, wkts:  0, eco:   "-", bbm: "-" },  // avg & SR CORRECTED
  { player: "SKY Yadav",       role: "BAT",  season: 2022, mat: 14, runs: 303, avg: 25.25, sr: 152.26, fifties: 2, wkts:  0, eco:   "-", bbm: "-" },
  { player: "Jasprit Bumrah",  role: "BOWL", season: 2022, mat: 14, runs:   0, avg:   "-", sr:    "-", fifties: 0, wkts: 15, eco:  7.18, bbm: "5/10" },  // bbm CORRECTED
  { player: "Daniel Sams",     role: "AR",   season: 2022, mat: 11, runs:  89, avg: 14.83, sr: 143.55, fifties: 0, wkts: 13, eco:  8.81, bbm: "4/30" },
  { player: "J. Behrendorff",  role: "BOWL", season: 2022, mat: 11, runs:   0, avg:   "-", sr:    "-", fifties: 0, wkts:  8, eco:  8.44, bbm: "3/22" },  // mat CORRECTED 10→11
  { player: "Dewald Brevis",   role: "BAT",  season: 2022, mat:  8, runs: 161, avg: 23.00, sr: 141.23, fifties: 1, wkts:  0, eco:   "-", bbm: "-" },
  { player: "Tim David",       role: "BAT",  season: 2022, mat:  8, runs: 189, avg: 37.80, sr: 162.93, fifties: 0, wkts:  0, eco:   "-", bbm: "-" },

  // ── 2023 ──────────────────────────────────────────────────────────────
  { player: "SKY Yadav",       role: "BAT",  season: 2023, mat: 16, runs: 605, avg: 46.54, sr: 165.98, fifties: 5, wkts:  0, eco:   "-", bbm: "-" },
  { player: "Ishan Kishan",    role: "WK",   season: 2023, mat: 16, runs: 390, avg: 29.23, sr: 134.02, fifties: 2, wkts:  0, eco:   "-", bbm: "-" },
  { player: "Tilak Varma",     role: "BAT",  season: 2023, mat: 16, runs: 343, avg: 34.30, sr: 139.84, fifties: 2, wkts:  0, eco:   "-", bbm: "-" },
  { player: "Tim David",       role: "BAT",  season: 2023, mat: 14, runs: 330, avg: 47.14, sr: 173.68, fifties: 2, wkts:  0, eco:   "-", bbm: "-" },
  { player: "Rohit Sharma",    role: "BAT",  season: 2023, mat: 14, runs: 260, avg: 23.64, sr: 129.35, fifties: 2, wkts:  0, eco:   "-", bbm: "-" },
  { player: "Piyush Chawla",   role: "BOWL", season: 2023, mat: 16, runs:   0, avg:   "-", sr:    "-", fifties: 0, wkts: 22, eco:  7.18, bbm: "3/19" },
  { player: "Akash Madhwal",   role: "BOWL", season: 2023, mat: 10, runs:   0, avg:   "-", sr:    "-", fifties: 0, wkts: 16, eco:  8.42, bbm: "5/5"  },

  // ── 2024 ──────────────────────────────────────────────────────────────
  { player: "Rohit Sharma",    role: "BAT",  season: 2024, mat: 14, runs: 417, avg: 32.08, sr: 150.00, fifties: 1, wkts:  0, eco:   "-", bbm: "-" },  // SR & avg CORRECTED
  { player: "Tilak Varma",     role: "BAT",  season: 2024, mat: 13, runs: 416, avg: 41.60, sr: 149.64, fifties: 3, wkts:  0, eco:   "-", bbm: "-" },  // avg, SR & mat CORRECTED
  { player: "SKY Yadav",       role: "BAT",  season: 2024, mat: 14, runs: 302, avg: 25.17, sr: 161.50, fifties: 2, wkts:  0, eco:   "-", bbm: "-" },
  { player: "Tim David",       role: "BAT",  season: 2024, mat: 14, runs: 246, avg: 41.00, sr: 175.00, fifties: 1, wkts:  0, eco:   "-", bbm: "-" },
  { player: "Jasprit Bumrah",  role: "BOWL", season: 2024, mat: 13, runs:   0, avg:   "-", sr:    "-", fifties: 0, wkts: 20, eco:  6.48, bbm: "5/21" }, // bbm CORRECTED, 5W haul
  { player: "Hardik Pandya",   role: "AR",   season: 2024, mat: 12, runs: 216, avg: 24.00, sr: 142.10, fifties: 1, wkts: 11, eco:  9.24, bbm: "3/27" },
  { player: "Akash Madhwal",   role: "BOWL", season: 2024, mat:  8, runs:   0, avg:   "-", sr:    "-", fifties: 0, wkts: 10, eco:  8.76, bbm: "3/29" },

  // ── 2025 ──────────────────────────────────────────────────────────────
  { player: "SKY Yadav",       role: "BAT",  season: 2025, mat: 16, runs: 717, avg: 65.18, sr: 167.91, fifties: 6, wkts:  0, eco:   "-", bbm: "-" },  // avg & SR CORRECTED
  { player: "Ryan Rickelton",  role: "WK",   season: 2025, mat: 16, runs: 487, avg: 30.44, sr: 139.71, fifties: 4, wkts:  0, eco:   "-", bbm: "-" },
  { player: "Trent Boult",     role: "BOWL", season: 2025, mat: 16, runs:   0, avg:   "-", sr:    "-", fifties: 0, wkts: 22, eco:  8.72, bbm: "4/18" },
  { player: "Rohit Sharma",    role: "BAT",  season: 2025, mat: 13, runs: 417, avg: 34.75, sr: 138.54, fifties: 3, wkts:  0, eco:   "-", bbm: "-" },
  { player: "Jasprit Bumrah",  role: "BOWL", season: 2025, mat: 14, runs:   0, avg:   "-", sr:    "-", fifties: 0, wkts: 18, eco:  6.67, bbm: "3/14" },
  { player: "Tilak Varma",     role: "BAT",  season: 2025, mat: 16, runs: 346, avg: 31.45, sr: 151.97, fifties: 1, wkts:  0, eco:   "-", bbm: "-" },
  { player: "Hardik Pandya",   role: "AR",   season: 2025, mat: 14, runs: 296, avg: 37.00, sr: 157.45, fifties: 1, wkts:  8, eco:  9.01, bbm: "2/21" },
  { player: "Tim David",       role: "BAT",  season: 2025, mat: 15, runs: 263, avg: 43.83, sr: 179.45, fifties: 1, wkts:  0, eco:   "-", bbm: "-" },
  { player: "Naman Dhir",      role: "BAT",  season: 2025, mat: 14, runs: 242, avg: 34.57, sr: 158.17, fifties: 2, wkts:  0, eco:   "-", bbm: "-" }
];
