// Campaign progression: grades, unlocks, the daily table, boss relics.

function gradeFor(score, rivalScore, table) {
  const margin = score - rivalScore;
  if (margin >= 25) return 'S';
  if (margin >= 12) return 'A';
  if (margin >= 0) return 'B';
  if (margin >= -12) return 'C';
  return 'D';
}

function tableCleared(score, table) {
  return score >= table.target;
}

function nextRivalName(tableIndex) {
  const next = TABLES[tableIndex + 1];
  return next ? next.rival : 'the house itself';
}

// The daily table is seeded by the date, so every player faces the
// same rival, event and deal on a given day.
function dailyTable(date) {
  const d = date || new Date();
  const seed = d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate();
  const table = TABLES[seed % TABLES.length];
  return { table, seed };
}

// Boss tables (every fourth) pay a relic into the save file.
function relicForTable(tableIndex) {
  if (!TABLES[tableIndex].boss) return null;
  return RELICS[Math.floor(tableIndex / 3) % RELICS.length];
}

function campaignSummary(save) {
  const cleared = Object.keys(save.grades).length;
  return 'campaign ' + cleared + '/144 tables cleared · ' +
    save.relics.length + '/' + RELICS.length + ' relics · unlocked table ' +
    save.unlocked + '/144';
}
