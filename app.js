/* ============================================================
   APP.JS — Navigation, Tables, Player Cards, UI Logic
   Mumbai Indians Analytics Dashboard
============================================================ */

// ==================== NAVIGATION ====================
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.section');
const sidebar = document.getElementById('sidebar');
const menuBtn = document.getElementById('menuBtn');
const mainContent = document.getElementById('mainContent');

function activateSection(sectionId) {
  sections.forEach(s => s.classList.remove('active'));
  navItems.forEach(n => n.classList.remove('active'));
  const target = document.getElementById(sectionId);
  if (target) target.classList.add('active');
  const navLink = document.querySelector(`[data-section="${sectionId}"]`);
  if (navLink) navLink.classList.add('active');

  // Rebuild charts for visible section
  setTimeout(initAllCharts, 50);
}

navItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    const section = item.getAttribute('data-section');
    activateSection(section);
    // Mobile
    if (window.innerWidth <= 768) {
      sidebar.classList.remove('mobile-open');
    }
  });
});

menuBtn.addEventListener('click', () => {
  if (window.innerWidth <= 768) {
    sidebar.classList.toggle('mobile-open');
  } else {
    sidebar.classList.toggle('collapsed');
    mainContent.classList.toggle('expanded');
    document.querySelector('.topbar').style.left = sidebar.classList.contains('collapsed') ? '0' : 'var(--sidebar-width)';
  }
});

// ==================== SEASON TAB FILTER ====================
const seasonTabs = document.querySelectorAll('.season-tab');
let activeSeason = 'all';

seasonTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    seasonTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeSeason = tab.getAttribute('data-year');
    filterDataBySeason(activeSeason);
  });
});

function filterDataBySeason(year) {
  // Filter player table
  const rows = document.querySelectorAll('#playerStatsBody tr');
  rows.forEach(row => {
    if (year === 'all') {
      row.style.display = '';
    } else {
      const rowYear = row.getAttribute('data-year');
      row.style.display = (rowYear === year) ? '' : 'none';
    }
  });
}

// ==================== BUILD TABLES ====================

// H2H Table
function buildH2HTable() {
  const tbody = document.getElementById('h2hTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  h2hData.forEach(row => {
    const pct = ((row.won / row.played) * 100).toFixed(1);
    const pctClass = +pct >= 55 ? 'good-pct' : (+pct >= 45 ? 'neutral-pct' : 'bad-pct');
    const statusBadge = +pct >= 55
      ? '<span style="color:#22c55e;font-size:.75rem;font-weight:700;">✅ Dominant</span>'
      : (+pct >= 45
        ? '<span style="color:#f59e0b;font-size:.75rem;font-weight:700;">⚖️ Even</span>'
        : '<span style="color:#ef4444;font-size:.75rem;font-weight:700;">❌ Trailing</span>');
    tbody.innerHTML += `
      <tr>
        <td><strong>${row.opp}</strong></td>
        <td>${row.played}</td>
        <td style="color:#22c55e;font-weight:700;">${row.won}</td>
        <td style="color:#ef4444;">${row.lost}</td>
        <td><span class="${pctClass}">${pct}%</span></td>
        <td>0</td>
        <td>${statusBadge}</td>
      </tr>`;
  });
}

// Player Stats Table (Full)
function buildPlayerStatsTable() {
  const tbody = document.getElementById('playerStatsBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  const roleColors = { BAT: '#0072ce', WK: '#c8a84b', BOWL: '#ef4444', AR: '#a855f7' };
  seasonPlayerStats.forEach(row => {
    const color = roleColors[row.role] || '#8b93b8';
    tbody.innerHTML += `
      <tr data-year="${row.season}">
        <td><strong>${row.player}</strong></td>
        <td><span style="background:${color}22;color:${color};padding:2px 8px;border-radius:10px;font-size:.72rem;font-weight:700;">${row.role}</span></td>
        <td style="color:#c8a84b;font-weight:700;">${row.season}</td>
        <td>${row.mat}</td>
        <td style="color:#00d4ff;">${row.runs || '-'}</td>
        <td>${row.avg || '-'}</td>
        <td>${row.sr || '-'}</td>
        <td>${row.fifties || '-'}</td>
        <td style="color:#ef4444;">${row.wkts || '-'}</td>
        <td>${row.eco || '-'}</td>
        <td>${row.bbm || '-'}</td>
      </tr>`;
  });
}

// Batting Table
function buildBattingTable() {
  const tbody = document.getElementById('battingTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  battingLeaders.forEach(row => {
    const total = (row.r2022 || 0) + (row.r2023 || 0) + (row.r2024 || 0) + (row.r2025 || 0);
    tbody.innerHTML += `
      <tr>
        <td><strong>${row.player}</strong></td>
        <td style="color:#8b93b8;">${row.r2022 || '—'}</td>
        <td style="color:#8b93b8;">${row.r2023 || '—'}</td>
        <td style="color:#8b93b8;">${row.r2024 || '—'}</td>
        <td style="color:#8b93b8;">${row.r2025 || '—'}</td>
        <td style="color:#c8a84b;font-weight:700;font-size:1rem;">${total}</td>
        <td style="color:#00d4ff;">${row.bestAvg}</td>
        <td style="color:#a855f7;">${row.bestSR}</td>
        <td>${row.fifties}</td>
        <td style="color:#f59e0b;">${row.hundreds}</td>
        <td style="color:#22c55e;">${row.sixes}</td>
      </tr>`;
  });
}

// Bowling Table
function buildBowlingTable() {
  const tbody = document.getElementById('bowlingTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  bowlingLeaders.forEach(row => {
    const total = (row.w2022 || 0) + (row.w2023 || 0) + (row.w2024 || 0) + (row.w2025 || 0);
    tbody.innerHTML += `
      <tr>
        <td><strong>${row.bowler}</strong></td>
        <td style="color:#8b93b8;">${row.w2022 || '—'}</td>
        <td style="color:#8b93b8;">${row.w2023 || '—'}</td>
        <td style="color:#8b93b8;">${row.w2024 || '—'}</td>
        <td style="color:#8b93b8;">${row.w2025 || '—'}</td>
        <td style="color:#ef4444;font-weight:700;font-size:1rem;">${total}</td>
        <td style="color:#22c55e;">${row.bestEco}</td>
        <td style="color:#00d4ff;">${row.bestAvg}</td>
        <td style="color:#c8a84b;">${row.bestFig}</td>
        <td>${row.fourW}</td>
      </tr>`;
  });
}

// ==================== PLAYER CARDS ====================
const roleMap = {
  batter: 'batter',
  bowler: 'bowler',
  allrounder: 'allrounder',
  wk: 'wk'
};

function buildPlayerCards(filter = 'all') {
  const grid = document.getElementById('playersGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const filtered = filter === 'all' ? players : players.filter(p => p.role === filter);
  filtered.forEach(p => {
    const isBowler = p.role === 'bowler';
    const mainStat1 = isBowler ? `<div class="pcs"><div class="pcs-val">${(p.stats.wkts || 0)}</div><div class="pcs-key">Wickets</div></div>` :
      `<div class="pcs"><div class="pcs-val">${(p.stats.runs || 0)}</div><div class="pcs-key">Runs</div></div>`;
    const mainStat2 = isBowler ?
      `<div class="pcs"><div class="pcs-val" style="color:#22c55e;">${p.stats.eco || '-'}</div><div class="pcs-key">Economy</div></div>` :
      `<div class="pcs"><div class="pcs-val" style="color:#22c55e;">${p.stats.fifties || 0}</div><div class="pcs-key">Fifties</div></div>`;
    const mainStat3 = isBowler ?
      `<div class="pcs"><div class="pcs-val" style="color:#a855f7;">${p.stats.bestFig || '-'}</div><div class="pcs-key">Best Fig</div></div>` :
      `<div class="pcs"><div class="pcs-val" style="color:#a855f7;">${p.stats.sr || '-'}</div><div class="pcs-key">Strike Rate</div></div>`;
    const mainStat4 = isBowler ?
      `<div class="pcs"><div class="pcs-val" style="color:#f59e0b;">${p.stats.avg || '-'}</div><div class="pcs-key">Bowl Avg</div></div>` :
      `<div class="pcs"><div class="pcs-val" style="color:#f59e0b;">${p.stats.avg || '-'}</div><div class="pcs-key">Bat Avg</div></div>`;

    const roleLabel = { batter: 'Batter', bowler: 'Bowler', allrounder: 'All-Rounder', wk: 'WK-Batter' };
    const capBadge = p.captain ? '<span style="background:rgba(200,168,75,.2);color:#c8a84b;font-size:.65rem;padding:2px 7px;border-radius:10px;font-weight:700;">CAPT</span>' : '';

    const card = document.createElement('div');
    card.className = 'player-card';
    card.setAttribute('data-player-id', p.id);
    card.innerHTML = `
      <div class="pc-avatar">${p.emoji}</div>
      <div class="pc-name">${p.name} ${capBadge}</div>
      <span class="pc-role ${p.role}">${roleLabel[p.role] || p.role}</span>
      <div class="pc-country"><span class="pc-nationality">${p.country}</span></div>
      <div class="pc-stats">
        ${mainStat1}${mainStat2}${mainStat3}${mainStat4}
      </div>
    `;
    card.addEventListener('click', () => openPlayerModal(p.id));
    grid.appendChild(card);
  });
}

// ==================== PLAYER FILTER BUTTONS ====================
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    buildPlayerCards(btn.getAttribute('data-filter'));
  });
});

// ==================== PLAYER MODAL ====================
const modal = document.getElementById('playerModal');
const modalClose = document.getElementById('modalClose');
const modalContent = document.getElementById('modalContent');

function openPlayerModal(id) {
  const p = players.find(pl => pl.id === id);
  if (!p) return;
  const isBowler = p.role === 'bowler';
  const seasons = p.seasons.filter(s => s.mat > 0);

  const topStatsHTML = isBowler ? `
    <div class="mstat"><div class="mstat-val">${p.stats.wkts}</div><div class="mstat-key">Total Wickets</div></div>
    <div class="mstat"><div class="mstat-val" style="color:#22c55e;">${p.stats.eco}</div><div class="mstat-key">Economy Rate</div></div>
    <div class="mstat"><div class="mstat-val" style="color:#a855f7;">${p.stats.bestFig}</div><div class="mstat-key">Best Figures</div></div>
  ` : `
    <div class="mstat"><div class="mstat-val">${p.stats.runs || 0}</div><div class="mstat-key">Total Runs</div></div>
    <div class="mstat"><div class="mstat-val" style="color:#22c55e;">${p.stats.avg}</div><div class="mstat-key">Batting Avg</div></div>
    <div class="mstat"><div class="mstat-val" style="color:#a855f7;">${p.stats.sr}</div><div class="mstat-key">Strike Rate</div></div>
  `;

  const tableRowsHTML = isBowler ? seasons.map(s => `
    <tr>
      <td>${s.year}${s.note ? ` <span style="color:#8b93b8;font-size:.7rem;">(${s.note})</span>` : ''}</td>
      <td>${s.mat}</td>
      <td>${s.wkts}</td>
      <td>${s.eco}</td>
      <td>${s.avg}</td>
      <td>${s.fiveW}</td>
    </tr>`).join('') : seasons.map(s => `
    <tr>
      <td>${s.year}${s.note ? ` <span style="color:#8b93b8;font-size:.7rem;">(${s.note})</span>` : ''}</td>
      <td>${s.mat}</td>
      <td>${s.runs}</td>
      <td>${s.avg}</td>
      <td>${s.sr}</td>
      <td>${s.fifties}</td>
    </tr>`).join('');

  const tableHeaderHTML = isBowler ? `
    <tr>
      <th>Season</th><th>Mat</th><th>Wkts</th><th>Eco</th><th>Avg</th><th>5W</th>
    </tr>` : `
    <tr>
      <th>Season</th><th>Mat</th><th>Runs</th><th>Avg</th><th>SR</th><th>50s</th>
    </tr>`;

  const roleColors = { batter: '#0072ce', bowler: '#ef4444', allrounder: '#a855f7', wk: '#c8a84b' };
  const roleColor = roleColors[p.role] || '#8b93b8';
  const roleLabel = { batter: 'Batter', bowler: 'Bowler', allrounder: 'All-Rounder', wk: 'WK-Batter' };

  modalContent.innerHTML = `
    <div class="modal-player-header">
      <div class="modal-avatar">${p.emoji}</div>
      <div>
        <div class="modal-player-name">${p.name}</div>
        <div class="modal-player-sub">
          <span style="background:${roleColor}22;color:${roleColor};padding:2px 10px;border-radius:10px;font-size:.75rem;font-weight:700;">${roleLabel[p.role]}</span>
          &nbsp; ${p.country} &nbsp; Age: ${p.age}
          ${p.captain ? '&nbsp; <span style="background:rgba(200,168,75,.2);color:#c8a84b;padding:2px 8px;border-radius:10px;font-size:.7rem;font-weight:700;">CAPTAIN</span>' : ''}
        </div>
      </div>
    </div>
    <div class="modal-stats-grid">
      ${topStatsHTML}
      <div class="mstat"><div class="mstat-val" style="color:#f59e0b;">${p.seasons.filter(s=>s.mat>0).length}</div><div class="mstat-key">Active Seasons</div></div>
      <div class="mstat"><div class="mstat-val" style="color:#c8a84b;">${isBowler ? (p.stats.avg || '-') : (p.stats.fifties || 0)}</div><div class="mstat-key">${isBowler ? 'Bowl Avg' : 'Fifties'}</div></div>
      <div class="mstat"><div class="mstat-val" style="color:#22c55e;">${isBowler ? (p.stats.sr || '-') : (p.stats.hundreds || 0)}</div><div class="mstat-key">${isBowler ? 'Ball/Wkt' : 'Hundreds'}</div></div>
    </div>
    <h4 style="color:#8b93b8;font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:.5px;margin-bottom:12px;">Season-by-Season Stats</h4>
    <table class="modal-season-table">
      <thead>${tableHeaderHTML}</thead>
      <tbody>${tableRowsHTML}</tbody>
    </table>
  `;

  modal.classList.add('open');
}

modalClose.addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('open');
});

// ==================== BATTING SEARCH ====================
const battingSearch = document.getElementById('battingSearch');
if (battingSearch) {
  battingSearch.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('#battingTableBody tr');
    rows.forEach(row => {
      const name = row.querySelector('td:first-child')?.textContent.toLowerCase() || '';
      row.style.display = name.includes(q) ? '' : 'none';
    });
  });
}

// ==================== INIT ====================
function initDashboard() {
  buildH2HTable();
  buildPlayerStatsTable();
  buildBattingTable();
  buildBowlingTable();
  buildPlayerCards();
  initAllCharts();
}

document.addEventListener('DOMContentLoaded', () => {
  initDashboard();
});

// Handle resize
window.addEventListener('resize', () => {
  Object.values(charts).forEach(c => { try { c.resize(); } catch(e){} });
});
