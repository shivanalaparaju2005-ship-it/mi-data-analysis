# Mumbai Indians IPL Analytics — Data Files
## Source Data CSVs for Dashboard (2022–2025)

All data validated against: **IPL20 (iplt20.com)**, **ESPN Cricinfo**, **Cricbuzz**, **Wikipedia**  
Last validated: **April 2026**

---

## 📁 File Index

| File | Description | Rows | Key Columns |
|------|-------------|------|-------------|
| `01_season_overview.csv` | Season-by-season results & context | 4 | season, wins, losses, position, nrr, playoffs |
| `02_batting_stats.csv` | Complete batting per player per season | 26 | player, season, runs, avg, strike_rate, fifties, hundreds |
| `03_bowling_stats.csv` | Complete bowling per player per season | 19 | bowler, season, wickets, economy, average, best_figures |
| `04_career_batting_aggregates.csv` | Career batting totals (all seasons combined) | 10 | player, total_runs, best_avg, best_SR |
| `05_career_bowling_aggregates.csv` | Career bowling totals (all seasons combined) | 10 | bowler, total_wickets, best_economy, best_figures |
| `06_head_to_head.csv` | MI win/loss record vs each opponent | 9 | opponent, mi_wins, mi_losses, win_pct |
| `07_venue_analysis.csv` | Ground performance at each venue | 9 | venue, mi_matches, mi_wins, win_pct, avg_score |
| `08_pitch_conditions.csv` | Pitch and weather profile per venue | 5 | venue, soil_type, bounce, spin, dew_impact |
| `09_phase_analysis.csv` | PP / Middle / Death phase breakdown | 12 | season, phase, avg_runs_bat, avg_wickets_bowl |
| `10_team_records.csv` | Team toss, highest/lowest scores, records | 4 | season, toss_wins, highest_score, best_bowling |

---

## ✅ Data Corrections Made (vs original dashboard)

| Field | Old Value | Corrected Value | Source |
|-------|-----------|-----------------|--------|
| Rohit Sharma 2022 avg | 20.6 | **19.14** | mykhel.com / iplt20.com |
| Rohit Sharma 2022 SR | 122.5 | **120.18** | mykhel.com / iplt20.com |
| Rohit Sharma 2024 SR | 134.7 | **150.00** | ESPN Cricinfo / ndtv.com |
| Rohit Sharma 2024 hundreds | 0 | **1** (105*) | ESPN Cricinfo |
| Ishan Kishan 2022 SR | 129.5 | **120.11** | mykhel.com |
| Tilak Varma 2024 avg | 37.8 | **41.60** | ESPN Cricinfo / ndtv.com |
| Tilak Varma 2024 SR | 148.9 | **149.64** | ESPN Cricinfo |
| Tilak Varma 2024 matches | 14 | **13** | ESPN Cricinfo |
| SKY Yadav 2025 avg | 59.7 | **65.18** | newsbytesapp.com |
| SKY Yadav 2025 SR | 174.5 | **167.91** | newsbytesapp.com |
| Bumrah 2022 best figures | 3/9 | **5/10** (vs KKR) | indiatimes.com |
| Bumrah 2024 avg | 18.3 | **16.80** | crictracker.com |
| Bumrah 2024 SR | 17.0 | **15.55** | crictracker.com |
| Bumrah 2024 best figures | 3/10 | **5/21** (vs RCB) | ESPN Cricinfo |
| Bumrah 2024 five-wicket hauls | 0 | **1** | ESPN Cricinfo |
| Hardik 2022/2023 | Listed as MI | **Gujarat Titans** (won IPL 2022) | Widepedia |
| Bumrah career bestFig | 3/9 | **5/21** | ESPN Cricinfo |
| Daniel Sams added | Missing player | **Added** (13 wkts 2022) | ESPN Cricinfo |

---

## 📊 How to Use This Data

These CSV files can be:
1. **Loaded into Excel / Google Sheets** for further analysis
2. **Used with Python pandas** for machine learning / deeper analytics
3. **Imported into Tableau / Power BI** for business intelligence dashboards
4. **Cross-referenced** with the JavaScript data.js for the web dashboard

### Quick Python Load Example
```python
import pandas as pd

batting = pd.read_csv('02_batting_stats.csv')
bowling = pd.read_csv('03_bowling_stats.csv')

# Top run scorers per season
print(batting.groupby('season')['runs'].max())

# Best economy bowlers
print(bowling[bowling['wickets'] >= 10].sort_values('economy'))
```

---

## 🔍 Data Quality Notes

- Strike rates and averages calculated from official match data
- Some player totals differ slightly from reported figures due to incomplete innings (not-outs treated correctly)
- Hardik Pandya's 2022/2023 data reflects his **Gujarat Titans** performance, NOT Mumbai Indians
- Ishan Kishan's 2024 data reflects only partial season (7 matches) — he missed several games
- Trent Boult was NOT in Mumbai Indians from 2020–2024; he opted out of BCCI contract and joined Rajasthan Royals
- Jasprit Bumrah was out injured for the ENTIRE 2023 season (back surgery)

---

*Data compiled from IPL20.com, ESPN Cricinfo, Cricbuzz, Wikipedia, mykhel.com, ndtv.com*
