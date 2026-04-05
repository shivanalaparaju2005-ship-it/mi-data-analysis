/* ============================================================
   CHARTS.JS — All Chart.js Visualizations
   Mumbai Indians Analytics Dashboard
============================================================ */

const CHART_DEFAULTS = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      labels: { color: '#8b93b8', font: { family: 'Inter', size: 11 }, padding: 16 }
    },
    tooltip: {
      backgroundColor: '#161b35',
      borderColor: '#252d56',
      borderWidth: 1,
      titleColor: '#f0f4ff',
      bodyColor: '#8b93b8',
      padding: 12,
      cornerRadius: 8
    }
  },
  scales: {
    x: {
      ticks: { color: '#8b93b8', font: { family: 'Inter', size: 11 } },
      grid: { color: 'rgba(255,255,255,0.05)' }
    },
    y: {
      ticks: { color: '#8b93b8', font: { family: 'Inter', size: 11 } },
      grid: { color: 'rgba(255,255,255,0.05)' }
    }
  }
};

Chart.defaults.font.family = 'Inter';

// Gradient helper
function makeGradient(ctx, color1, color2) {
  const grad = ctx.createLinearGradient(0, 0, 0, 300);
  grad.addColorStop(0, color1);
  grad.addColorStop(1, color2);
  return grad;
}

let charts = {};

function destroyChart(id) {
  if (charts[id]) { charts[id].destroy(); delete charts[id]; }
}

// ===========================
// OVERVIEW SECTION CHARTS
// ===========================

function buildSeasonPerfChart() {
  destroyChart('seasonPerf');
  const ctx = document.getElementById('seasonPerfChart')?.getContext('2d');
  if (!ctx) return;
  const winGrad = makeGradient(ctx, 'rgba(34,197,94,0.6)', 'rgba(34,197,94,0.05)');
  const lossGrad = makeGradient(ctx, 'rgba(239,68,68,0.5)', 'rgba(239,68,68,0.05)');
  charts['seasonPerf'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['IPL 2022', 'IPL 2023', 'IPL 2024', 'IPL 2025'],
      datasets: [
        {
          label: 'Wins',
          data: [4, 9, 4, 9],
          backgroundColor: winGrad,
          borderColor: '#22c55e',
          borderWidth: 2,
          borderRadius: 8,
          borderSkipped: false
        },
        {
          label: 'Losses',
          data: [10, 5, 10, 5],
          backgroundColor: lossGrad,
          borderColor: '#ef4444',
          borderWidth: 2,
          borderRadius: 8,
          borderSkipped: false
        }
      ]
    },
    options: {
      ...CHART_DEFAULTS,
      plugins: {
        ...CHART_DEFAULTS.plugins,
        annotation: {}
      },
      scales: {
        ...CHART_DEFAULTS.scales,
        y: {
          ...CHART_DEFAULTS.scales.y,
          max: 14,
          ticks: { color: '#8b93b8', stepSize: 2 }
        }
      }
    }
  });
}

function buildTossChart() {
  destroyChart('toss');
  const ctx = document.getElementById('tossChart')?.getContext('2d');
  if (!ctx) return;
  charts['toss'] = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Won Toss & Won Match', 'Won Toss & Lost Match', 'Lost Toss & Won Match', 'Lost Toss & Lost Match'],
      datasets: [{
        data: [28, 17, 14, 21],
        backgroundColor: ['rgba(34,197,94,0.8)', 'rgba(239,68,68,0.6)', 'rgba(0,212,255,0.6)', 'rgba(245,158,11,0.5)'],
        borderColor: '#11152b',
        borderWidth: 3
      }]
    },
    options: {
      ...CHART_DEFAULTS,
      cutout: '65%',
      scales: {}
    }
  });
}

// ===========================
// TEAM SECTION CHARTS
// ===========================

function buildWinLossChart() {
  destroyChart('winLoss');
  const ctx = document.getElementById('winLossChart')?.getContext('2d');
  if (!ctx) return;
  charts['winLoss'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['2022', '2023', '2024', '2025'],
      datasets: [
        { label: 'Wins', data: [4, 9, 4, 9], backgroundColor: 'rgba(34,197,94,0.7)', borderColor: '#22c55e', borderWidth: 2, borderRadius: 8, borderSkipped: false },
        { label: 'Losses', data: [10, 5, 10, 5], backgroundColor: 'rgba(239,68,68,0.6)', borderColor: '#ef4444', borderWidth: 2, borderRadius: 8, borderSkipped: false }
      ]
    },
    options: { ...CHART_DEFAULTS }
  });
}

function buildChaseVsDefendChart() {
  destroyChart('chaseDefend');
  const ctx = document.getElementById('chaseVsDefendChart')?.getContext('2d');
  if (!ctx) return;
  charts['chaseDefend'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['2022', '2023', '2024', '2025'],
      datasets: [
        { label: 'Chase Wins', data: [3, 6, 3, 6], backgroundColor: 'rgba(0,212,255,0.7)', borderColor: '#00d4ff', borderWidth: 2, borderRadius: 6, borderSkipped: false },
        { label: 'Defend Wins', data: [1, 3, 1, 3], backgroundColor: 'rgba(168,85,247,0.6)', borderColor: '#a855f7', borderWidth: 2, borderRadius: 6, borderSkipped: false }
      ]
    },
    options: { ...CHART_DEFAULTS }
  });
}

function buildRRChart() {
  destroyChart('rr');
  const ctx = document.getElementById('rrChart')?.getContext('2d');
  if (!ctx) return;
  const grad = makeGradient(ctx, 'rgba(200,168,75,0.5)', 'rgba(200,168,75,0.02)');
  charts['rr'] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['2022', '2023', '2024', '2025'],
      datasets: [{
        label: 'Avg Run Rate',
        data: [7.8, 8.4, 7.9, 8.7],
        borderColor: '#c8a84b',
        backgroundColor: grad,
        fill: true,
        tension: 0.45,
        pointRadius: 5,
        pointBackgroundColor: '#c8a84b',
        borderWidth: 2.5
      }]
    },
    options: {
      ...CHART_DEFAULTS,
      scales: {
        ...CHART_DEFAULTS.scales,
        y: { ...CHART_DEFAULTS.scales.y, min: 7, max: 10 }
      }
    }
  });
}

function buildBoundaryChart() {
  destroyChart('boundary');
  const ctx = document.getElementById('boundaryChart')?.getContext('2d');
  if (!ctx) return;
  charts['boundary'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['IPL 2022', 'IPL 2023', 'IPL 2024', 'IPL 2025'],
      datasets: [
        { label: 'Fours (4s)', data: [178, 212, 185, 232], backgroundColor: 'rgba(0,114,206,0.7)', borderColor: '#0072ce', borderWidth: 2, borderRadius: 6, borderSkipped: false },
        { label: 'Sixes (6s)', data: [112, 148, 121, 165], backgroundColor: 'rgba(200,168,75,0.7)', borderColor: '#c8a84b', borderWidth: 2, borderRadius: 6, borderSkipped: false }
      ]
    },
    options: { ...CHART_DEFAULTS }
  });
}

function buildPowerplayChart() {
  destroyChart('powerplay');
  const ctx = document.getElementById('powerplayChart')?.getContext('2d');
  if (!ctx) return;
  charts['powerplay'] = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Batting PP', 'Bowling PP', 'Middle Overs Bat', 'Middle Overs Bowl', 'Death Bat', 'Death Bowl'],
      datasets: [
        {
          label: '2023',
          data: [62, 74, 78, 68, 85, 72],
          borderColor: '#22c55e', backgroundColor: 'rgba(34,197,94,0.12)', borderWidth: 2
        },
        {
          label: '2025',
          data: [70, 80, 82, 76, 90, 85],
          borderColor: '#00d4ff', backgroundColor: 'rgba(0,212,255,0.1)', borderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: CHART_DEFAULTS.plugins.legend },
      scales: {
        r: {
          angleLines: { color: 'rgba(255,255,255,0.08)' },
          grid: { color: 'rgba(255,255,255,0.06)' },
          ticks: { color: '#4a5280', backdropColor: 'transparent', stepSize: 20 },
          pointLabels: { color: '#8b93b8', font: { size: 11 } }
        }
      }
    }
  });
}

// ===========================
// BATTING SECTION CHARTS
// ===========================

function buildTopBattersChart() {
  destroyChart('topBatters');
  const ctx = document.getElementById('topBattersChart')?.getContext('2d');
  if (!ctx) return;
  charts['topBatters'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['2022 - Ishan Kishan', '2023 - SKY', '2024 - Rohit Sharma', '2025 - SKY'],
      datasets: [{
        label: 'Top Scorer Runs',
        data: [418, 605, 417, 717],
        backgroundColor: [
          'rgba(0,114,206,0.7)', 'rgba(0,212,255,0.7)', 'rgba(200,168,75,0.7)', 'rgba(34,197,94,0.7)'
        ],
        borderColor: ['#0072ce', '#00d4ff', '#c8a84b', '#22c55e'],
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false
      }]
    },
    options: { ...CHART_DEFAULTS, indexAxis: 'y' }
  });
}

function buildStrikerateChart() {
  destroyChart('sr');
  const ctx = document.getElementById('strikerateChart')?.getContext('2d');
  if (!ctx) return;
  charts['sr'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Rohit', 'SKY', 'Ishan K', 'Tilak V', 'Tim David', 'Hardik', 'Rickelton', 'Naman D'],
      datasets: [{
        label: 'Strike Rate (Best Season)',
        data: [134.7, 174.5, 134.2, 151.9, 179.0, 157.4, 139.7, 158.5],
        backgroundColor: 'rgba(168,85,247,0.7)',
        borderColor: '#a855f7',
        borderWidth: 2,
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options: { ...CHART_DEFAULTS }
  });
}

function buildPhaseChart() {
  destroyChart('phase');
  const ctx = document.getElementById('phaseChart')?.getContext('2d');
  if (!ctx) return;
  charts['phase'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['IPL 2022', 'IPL 2023', 'IPL 2024', 'IPL 2025'],
      datasets: [
        { label: 'Powerplay (1-6)', data: [42, 55, 44, 61], backgroundColor: 'rgba(0,114,206,0.8)', borderColor: '#0072ce', borderWidth: 2, borderRadius: 6, borderSkipped: false },
        { label: 'Middle (7-15)', data: [78, 94, 80, 102], backgroundColor: 'rgba(200,168,75,0.7)', borderColor: '#c8a84b', borderWidth: 2, borderRadius: 6, borderSkipped: false },
        { label: 'Death (16-20)', data: [58, 63, 57, 72], backgroundColor: 'rgba(239,68,68,0.7)', borderColor: '#ef4444', borderWidth: 2, borderRadius: 6, borderSkipped: false }
      ]
    },
    options: { ...CHART_DEFAULTS }
  });
}

function buildRunsVsBallsChart() {
  destroyChart('rvb');
  const ctx = document.getElementById('runsVsBallsChart')?.getContext('2d');
  if (!ctx) return;
  charts['rvb'] = new Chart(ctx, {
    type: 'bubble',
    data: {
      datasets: [
        { label: 'SKY 2025', data: [{ x: 411, y: 717, r: 22 }], backgroundColor: 'rgba(0,212,255,0.7)' },
        { label: 'SKY 2023', data: [{ x: 365, y: 605, r: 18 }], backgroundColor: 'rgba(0,212,255,0.45)' },
        { label: 'IK 2022', data: [{ x: 323, y: 418, r: 14 }], backgroundColor: 'rgba(200,168,75,0.65)' },
        { label: 'Rohit 2024', data: [{ x: 310, y: 417, r: 14 }], backgroundColor: 'rgba(34,197,94,0.6)' },
        { label: 'Tilak 2024', data: [{ x: 279, y: 416, r: 13 }], backgroundColor: 'rgba(168,85,247,0.65)' },
        { label: 'Tim D 2023', data: [{ x: 190, y: 330, r: 11 }], backgroundColor: 'rgba(245,158,11,0.65)' },
        { label: 'Tim D 2025', data: [{ x: 147, y: 263, r: 12 }], backgroundColor: 'rgba(239,68,68,0.65)' }
      ]
    },
    options: {
      ...CHART_DEFAULTS,
      scales: {
        x: { ...CHART_DEFAULTS.scales.x, title: { display: true, text: 'Balls Faced', color: '#8b93b8' } },
        y: { ...CHART_DEFAULTS.scales.y, title: { display: true, text: 'Runs', color: '#8b93b8' } }
      }
    }
  });
}

// ===========================
// BOWLING SECTION CHARTS
// ===========================

function buildTopBowlersChart() {
  destroyChart('topBowlers');
  const ctx = document.getElementById('topBowlersChart')?.getContext('2d');
  if (!ctx) return;
  charts['topBowlers'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['2022 - Bumrah', '2023 - P. Chawla', '2024 - Bumrah', '2025 - Boult'],
      datasets: [{
        label: 'Top Wicket-Taker',
        data: [15, 22, 20, 22],
        backgroundColor: [
          'rgba(239,68,68,0.7)', 'rgba(168,85,247,0.7)', 'rgba(239,68,68,0.7)', 'rgba(0,212,255,0.7)'
        ],
        borderColor: ['#ef4444', '#a855f7', '#ef4444', '#00d4ff'],
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false
      }]
    },
    options: { ...CHART_DEFAULTS, indexAxis: 'y' }
  });
}

function buildEconomyChart() {
  destroyChart('economy');
  const ctx = document.getElementById('economyChart')?.getContext('2d');
  if (!ctx) return;
  charts['economy'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Bumrah', 'P. Chawla', 'Boult', 'Madhwal', 'M. Ashwin', 'Behrendorff', 'Arjun T.', 'Pandya'],
      datasets: [{
        label: 'Economy Rate',
        data: [6.48, 7.18, 8.72, 8.42, 8.01, 8.44, 8.92, 9.24],
        backgroundColor: function(ctx) {
          const val = ctx.dataset.data[ctx.dataIndex];
          if (val < 7.5) return 'rgba(34,197,94,0.7)';
          if (val < 9) return 'rgba(245,158,11,0.7)';
          return 'rgba(239,68,68,0.6)';
        },
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options: {
      ...CHART_DEFAULTS,
      scales: {
        ...CHART_DEFAULTS.scales,
        y: { ...CHART_DEFAULTS.scales.y, min: 5, max: 11 }
      }
    }
  });
}

function buildDotBallChart() {
  destroyChart('dotball');
  const ctx = document.getElementById('dotBallChart')?.getContext('2d');
  if (!ctx) return;
  charts['dotball'] = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Bumrah Dots', 'Boult Dots', 'Chawla Dots', 'Madhwal Dots', 'Others'],
      datasets: [{
        data: [48, 41, 38, 35, 44],
        backgroundColor: ['rgba(239,68,68,0.8)', 'rgba(0,212,255,0.7)', 'rgba(168,85,247,0.7)', 'rgba(245,158,11,0.7)', 'rgba(139,147,184,0.4)'],
        borderColor: '#11152b',
        borderWidth: 3
      }]
    },
    options: { ...CHART_DEFAULTS, cutout: '60%', scales: {} }
  });
}

function buildBowlingPhaseChart() {
  destroyChart('bowlphase');
  const ctx = document.getElementById('bowlingPhaseChart')?.getContext('2d');
  if (!ctx) return;
  charts['bowlphase'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['2022', '2023', '2024', '2025'],
      datasets: [
        { label: 'PP Wickets (1-6)', data: [12, 20, 15, 24], backgroundColor: 'rgba(0,114,206,0.75)', borderColor: '#0072ce', borderWidth: 2, borderRadius: 5, borderSkipped: false },
        { label: 'Middle Wkts (7-15)', data: [28, 38, 32, 30], backgroundColor: 'rgba(200,168,75,0.7)', borderColor: '#c8a84b', borderWidth: 2, borderRadius: 5, borderSkipped: false },
        { label: 'Death Wkts (16-20)', data: [22, 24, 26, 21], backgroundColor: 'rgba(239,68,68,0.7)', borderColor: '#ef4444', borderWidth: 2, borderRadius: 5, borderSkipped: false }
      ]
    },
    options: { ...CHART_DEFAULTS }
  });
}

function buildBumrahBoultChart() {
  destroyChart('bumboult');
  const ctx = document.getElementById('bumrahBoultChart')?.getContext('2d');
  if (!ctx) return;
  charts['bumboult'] = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Wickets', 'Economy', 'Dot%', 'PP Impact', 'Death Impact', 'BBM'],
      datasets: [
        { label: 'Bumrah (2024)', data: [90, 95, 88, 92, 96, 85], borderColor: '#ef4444', backgroundColor: 'rgba(239,68,68,0.12)', borderWidth: 2 },
        { label: 'Boult (2025)', data: [85, 70, 78, 88, 82, 80], borderColor: '#00d4ff', backgroundColor: 'rgba(0,212,255,0.1)', borderWidth: 2 }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: CHART_DEFAULTS.plugins.legend },
      scales: {
        r: {
          angleLines: { color: 'rgba(255,255,255,0.08)' },
          grid: { color: 'rgba(255,255,255,0.06)' },
          ticks: { color: '#4a5280', backdropColor: 'transparent', stepSize: 25 },
          pointLabels: { color: '#8b93b8', font: { size: 11 } },
          max: 100, min: 0
        }
      }
    }
  });
}

// ===========================
// GROUND SECTION CHARTS
// ===========================

function buildVenueWinChart() {
  destroyChart('venueWin');
  const ctx = document.getElementById('venueWinChart')?.getContext('2d');
  if (!ctx) return;
  charts['venueWin'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Wankhede', 'DY Patil', 'Eden Gardens', 'Chinnaswamy', 'NM Stadium', 'PCA Mohali', 'Chepauk', 'Kotla'],
      datasets: [{
        label: 'Win % at Venue',
        data: [62.5, 58.3, 50, 37.5, 42.8, 50, 40, 55],
        backgroundColor: function(ctx) {
          const val = ctx.dataset.data[ctx.dataIndex];
          if (val >= 55) return 'rgba(34,197,94,0.75)';
          if (val >= 45) return 'rgba(245,158,11,0.7)';
          return 'rgba(239,68,68,0.65)';
        },
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options: {
      ...CHART_DEFAULTS,
      scales: {
        ...CHART_DEFAULTS.scales,
        y: { ...CHART_DEFAULTS.scales.y, max: 100, ticks: { ...CHART_DEFAULTS.scales.y.ticks, callback: v => v + '%' } }
      }
    }
  });
}

function buildHomeAwayChart() {
  destroyChart('homeAway');
  const ctx = document.getElementById('homeAwayChart')?.getContext('2d');
  if (!ctx) return;
  charts['homeAway'] = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Home Wins', 'Home Losses', 'Away Wins', 'Away Losses'],
      datasets: [{
        data: [22, 14, 13, 24],
        backgroundColor: ['rgba(34,197,94,0.8)', 'rgba(239,68,68,0.6)', 'rgba(0,212,255,0.7)', 'rgba(168,85,247,0.5)'],
        borderColor: '#11152b', borderWidth: 3
      }]
    },
    options: { ...CHART_DEFAULTS, cutout: '55%', scales: {} }
  });
}

function buildVenueScoreChart() {
  destroyChart('venueScore');
  const ctx = document.getElementById('venueScoreChart')?.getContext('2d');
  if (!ctx) return;
  charts['venueScore'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Wankhede', 'DY Patil', 'Chinnaswamy', 'Eden Gdns', 'NM Stadium', 'PCA Mohali'],
      datasets: [{
        label: 'Avg 1st Innings Score',
        data: [185, 174, 178, 168, 170, 172],
        backgroundColor: 'rgba(0,114,206,0.7)',
        borderColor: '#0072ce',
        borderWidth: 2,
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options: {
      ...CHART_DEFAULTS,
      scales: { ...CHART_DEFAULTS.scales, y: { ...CHART_DEFAULTS.scales.y, min: 155, max: 200 } }
    }
  });
}

function buildTossDecisionChart() {
  destroyChart('tossDecision');
  const ctx = document.getElementById('tossDecisionChart')?.getContext('2d');
  if (!ctx) return;
  charts['tossDecision'] = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['Chose to Bowl First', 'Chose to Bat First'],
      datasets: [{
        data: [62, 38],
        backgroundColor: ['rgba(0,212,255,0.75)', 'rgba(200,168,75,0.7)'],
        borderColor: '#11152b', borderWidth: 3
      }]
    },
    options: { ...CHART_DEFAULTS, scales: {} }
  });
}

// ===========================
// WEATHER SECTION CHARTS
// ===========================

function buildWeatherScoreChart() {
  destroyChart('weatherScore');
  const ctx = document.getElementById('weatherScoreChart')?.getContext('2d');
  if (!ctx) return;
  charts['weatherScore'] = new Chart(ctx, {
    type: 'scatter',
    data: {
      datasets: [
        {
          label: 'Clear/Sunny Matches',
          data: [
            { x: 28, y: 182 }, { x: 30, y: 175 }, { x: 32, y: 168 },
            { x: 27, y: 188 }, { x: 31, y: 172 }, { x: 29, y: 185 }
          ],
          backgroundColor: 'rgba(245,158,11,0.7)', pointRadius: 7
        },
        {
          label: 'Dew-Affected Matches',
          data: [
            { x: 24, y: 195 }, { x: 26, y: 188 }, { x: 23, y: 201 },
            { x: 25, y: 192 }, { x: 27, y: 184 }
          ],
          backgroundColor: 'rgba(0,212,255,0.7)', pointRadius: 7
        }
      ]
    },
    options: {
      ...CHART_DEFAULTS,
      scales: {
        x: { ...CHART_DEFAULTS.scales.x, title: { display: true, text: 'Temperature (°C)', color: '#8b93b8' } },
        y: { ...CHART_DEFAULTS.scales.y, title: { display: true, text: 'Team Score', color: '#8b93b8' }, min: 155, max: 215 }
      }
    }
  });
}

function buildDewChart() {
  destroyChart('dew');
  const ctx = document.getElementById('dewChart')?.getContext('2d');
  if (!ctx) return;
  charts['dew'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['2022', '2023', '2024', '2025'],
      datasets: [
        { label: '1st Innings Avg', data: [168, 172, 165, 179], backgroundColor: 'rgba(200,168,75,0.7)', borderColor: '#c8a84b', borderWidth: 2, borderRadius: 6, borderSkipped: false },
        { label: '2nd Innings Avg (Chasing)', data: [175, 185, 171, 190], backgroundColor: 'rgba(0,212,255,0.65)', borderColor: '#00d4ff', borderWidth: 2, borderRadius: 6, borderSkipped: false }
      ]
    },
    options: {
      ...CHART_DEFAULTS,
      scales: { ...CHART_DEFAULTS.scales, y: { ...CHART_DEFAULTS.scales.y, min: 150, max: 210 } }
    }
  });
}

function buildDayNightChart() {
  destroyChart('dayNight');
  const ctx = document.getElementById('dayNightChart')?.getContext('2d');
  if (!ctx) return;
  charts['dayNight'] = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Day Matches Won', 'Day Matches Lost', 'Night Matches Won', 'Night Matches Lost'],
      datasets: [{
        data: [8, 10, 28, 28],
        backgroundColor: ['rgba(245,158,11,0.8)', 'rgba(245,158,11,0.3)', 'rgba(168,85,247,0.8)', 'rgba(168,85,247,0.3)'],
        borderColor: '#11152b', borderWidth: 3
      }]
    },
    options: { ...CHART_DEFAULTS, cutout: '55%', scales: {} }
  });
}

function buildPitchWearChart() {
  destroyChart('pitchWear');
  const ctx = document.getElementById('pitchWearChart')?.getContext('2d');
  if (!ctx) return;
  charts['pitchWear'] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Over 1-4', 'Over 5-8', 'Over 9-12', 'Over 13-16', 'Over 17-20'],
      datasets: [
        {
          label: 'Avg Runs/Over (Batting)',
          data: [9.2, 7.8, 8.4, 9.6, 11.2],
          borderColor: '#c8a84b', backgroundColor: 'rgba(200,168,75,0.1)',
          fill: true, tension: 0.4, pointRadius: 5, borderWidth: 2.5
        },
        {
          label: 'Wickets/Over (Bowling)',
          data: [0.5, 0.4, 0.45, 0.55, 0.7],
          borderColor: '#ef4444', backgroundColor: 'rgba(239,68,68,0.08)',
          fill: true, tension: 0.4, pointRadius: 5, borderWidth: 2.5,
          yAxisID: 'y2'
        }
      ]
    },
    options: {
      ...CHART_DEFAULTS,
      scales: {
        ...CHART_DEFAULTS.scales,
        y2: { position: 'right', ticks: { color: '#ef4444' }, grid: { display: false } }
      }
    }
  });
}

// ========== INIT ALL CHARTS ==========
function initAllCharts() {
  buildSeasonPerfChart();
  buildTossChart();
  buildWinLossChart();
  buildChaseVsDefendChart();
  buildRRChart();
  buildBoundaryChart();
  buildPowerplayChart();
  buildTopBattersChart();
  buildStrikerateChart();
  buildPhaseChart();
  buildRunsVsBallsChart();
  buildTopBowlersChart();
  buildEconomyChart();
  buildDotBallChart();
  buildBowlingPhaseChart();
  buildBumrahBoultChart();
  buildVenueWinChart();
  buildHomeAwayChart();
  buildVenueScoreChart();
  buildTossDecisionChart();
  buildWeatherScoreChart();
  buildDewChart();
  buildDayNightChart();
  buildPitchWearChart();
}
