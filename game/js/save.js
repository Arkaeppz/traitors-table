// Local save: unlocked tables, grades, achievements, relics.
// Stored under one key; a fresh player starts with table 1 open and
// the cover state (three achievements already lit) only in screenshots.

const SAVE_KEY = 'traitors-table';

function defaultSave() {
  return { unlocked: 1, grades: {}, ach: ACHIEVEMENTS.map(() => 0), relics: [] };
}

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultSave();
    const parsed = JSON.parse(raw);
    return Object.assign(defaultSave(), parsed);
  } catch (e) {
    return defaultSave();
  }
}

function persistSave(save) {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* private mode */ }
}

function unlockAchievement(save, name) {
  const i = ACHIEVEMENTS.indexOf(name);
  if (i >= 0 && !save.ach[i]) { save.ach[i] = 1; return true; }
  return false;
}

function recordResult(save, tableIndex, grade, won) {
  save.grades[tableIndex] = grade;
  if (won && tableIndex + 2 > save.unlocked)
    save.unlocked = Math.min(TABLES.length, tableIndex + 2);
  const relic = won ? relicForTable(tableIndex) : null;
  if (relic && !save.relics.includes(relic.name)) save.relics.push(relic.name);
  if (won && TABLES[tableIndex].boss) unlockAchievement(save, 'Beat a Boss');
  persistSave(save);
  return relic;
}

function achievementsLit(save) {
  return save.ach.filter(Boolean).length;
}
