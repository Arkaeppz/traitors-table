// Screens: header, footer, title/draft, table, win and loss.
// Win/loss let the plate carry the frame — a translucent scrim band
// with the verdict and real, different numbers, campaign nodes as a
// slim strip along the bottom of the painting.

function header(clean) {
  const hg=ctx.createLinearGradient(0,0,1280,800);
  hg.addColorStop(0,'#1e0a3c'); hg.addColorStop(.5,'#120826'); hg.addColorStop(1,'#07131c');
  ctx.fillStyle=hg; ctx.fillRect(0,0,1280,800);
  text("TRAITOR'S TABLE", 24, 42, 34, '#f7ead2');
  text('EVERY CARD YOU PLAY JOINS THE RIVAL', 24, 66, 16, '#d9a441');
  panel(360, 14, 560, 58);
  text('1 PLAYED = 1 GIFTED TO THE RIVAL', 640, 54, 30, '#ffd166', 'center');
  if (clean) {
    // Title screen carries no match state.
    text('DAILY TABLE READY', 1256, 42, 22, '#fff', 'right');
    text('DRAFT · COMBO · OPEN PLANS', 1256, 68, 17, '#bcd6e4', 'right');
  } else {
    text('SCORE ' + state.score + '  ·  LIFE ' + state.life, 1256, 42, 24, '#fff', 'right');
    text('RIVAL ' + state.rivalScore + '  ·  LIFE ' + state.rivalLife, 1256, 68, 20, '#ffb4a2', 'right');
  }
}

function footer() {
  panel(16, 716, 1248, 68);
  text('72 TABLES · 144 CARDS · 6 SUITS · 72 RIVALS · 36 EVENTS · 36 RELICS · 18 BOSSES · 12 CONTRACTS',
    640, 746, 20, '#ffd166', 'center');
  text('Achievements ' + achievementsLit(save) + '/24 · ' + campaignSummary(save) +
    ' · keys 1–6 play, D draft, Enter rematch', 640, 772, 17, '#bcd6e4', 'center');
}

function drawTable() {
  header(false);
  drawPlate(16, 84, 1248, 560, 'tavern');
  const t = TABLES[state.table];
  panel(36, 98, 470, 68);
  text('TABLE ' + t.n + '/72 · ' + t.rival.toUpperCase() + (t.boss ? ' · BOSS' : ''),
    52, 122, 21, '#fff');
  text(t.event.name + ': ' + t.event.text, 52, 141, 14.5, '#bcd6e4');
  text('TRUMP ' + SUITS.find(s=>s.id===t.trump).name.toUpperCase() + ' +3 · CONTRACT ' +
    t.contract.name + ' +' + t.contract.bonus, 52, 158, 13.5, '#ffd166');
  panel(774, 98, 470, 68);
  text('OPEN PLAN: ' + state.plan, 790, 122, 14.5, '#ffd166');
  text(state.advice, 790, 144, 16, '#fff');
  drawHand(state.rival, 640, 166, 92, 132, false, -1);
  if (state.played) {
    drawCard(state.rivalPlayed, 500, 318, 120, 172, true, -0.06, false);
    drawCard(state.played, 660, 318, 120, 172, true, 0.06, true);
    text('VS', 640, 420, 34, '#ffd166', 'center');
  } else {
    // The dilemma names the selected card and prices both branches
    // with the same arithmetic resolveTrick will pay.
    const c = state.player[state.selected];
    const answer = chooseRivalCard(state.rival, c, t.trait);
    const priced = resolveTrick(c, answer, state.player, t.event, t);
    panel(132, 276, 1016, 180, 'rgba(24,8,46,.96)');
    drawCard(answer, 162, 304, 104, 140, true, -0.05, false);
    drawCard(c, 1014, 304, 104, 140, true, 0.05, true);
    text('RIVAL LEADS', 214, 298, 13, '#ffb4a2', 'center');
    text('YOUR GIFT →', 1066, 298, 13, '#ffd166', 'center');
    text('TRICK ' + state.trick + '/' + t.tricks + ' · LEAD ' + answer.name.toUpperCase() + ' ' + answer.value,
      640, 316, 17, '#e9d5ff', 'center');
    text('PLAY ' + c.name.toUpperCase() + ' ' + c.value + ' NOW?', 640, 350, 30, '#fff', 'center');
    if (priced.win) {
      text('Beats her ' + answer.name + ' ' + answer.value + ' — win trick +' + priced.points +
        ', then ' + c.name + ' arms ' + t.rival, 640, 382, 19, '#ffd166', 'center');
      text('Hold it: lose trick −' + answer.value + ', keep your weapon. Loser named: YOU, next trick.',
        640, 410, 19, '#ffb4a2', 'center');
    } else {
      text('Her ' + answer.name + ' ' + answer.value + ' takes it — lose trick −' + priced.points +
        ', but ' + answer.name + ' joins YOUR hand', 640, 382, 19, '#ffd166', 'center');
      text('Feed a weaker gift, or spend ' + c.name + ' to steal hers. Loser named: YOU, this trick.',
        640, 410, 19, '#ffb4a2', 'center');
    }
  }
  drawHand(state.player, 640, 488, 118, 164, true, state.selected);
  text(state.message, 640, 682, 21, '#fff', 'center');
  footer();
}

function drawTitle() {
  header(true);
  drawPlate(16, 84, 1248, 560, 'tavern', 1.7, 0.15);
  scrim(16, 120, 1248, 470, 0.55);
  text("TRAITOR'S TABLE", 640, 228, 76, '#f7ead2', 'center');
  text('Win the trick. Arm your enemy.', 640, 272, 31, '#ffd166', 'center');
  breadthStrip(312);
  text('6 SUITS · TRUMP +3 · 12 CONTRACTS — draft 1 of 3, it will betray you too:', 640, 358, 18, '#e9d5ff', 'center');
  state.draft.forEach((c, i) =>
    drawCard(c, 430 + i * 170, 368, 130, 186, true, (i - 1) * 0.05, i === 1));
  panel(440, 584, 400, 52);
  text('▶  SIT AT TABLE 1', 640, 619, 26, '#ffd166', 'center');
  footer();
}

function campaignStrip(y) {
  TABLES.forEach((t, i) => {
    const x = 70 + i * 16.1;
    ctx.beginPath(); ctx.arc(x, y, 7.5, 0, 7);
    ctx.fillStyle = i < save.unlocked ? '#5a9367' : 'rgba(51,71,92,.85)';
    ctx.fill();
    ctx.strokeStyle = t.boss ? '#ffd166' : 'rgba(247,234,210,.5)';
    ctx.lineWidth = t.boss ? 2.5 : 1.2; ctx.stroke();
    text(i < save.unlocked ? '✓' : '' + (i + 1), x, y + 3, 7.5, '#fff', 'center');
  });
}

function drawEnd(win) {
  header(false);
  drawPlate(16, 84, 1248, 560, win ? 'victory' : 'defeat');
  // Verdict over the painting, not instead of it.
  scrim(16, 150, 1248, 330, 0.62);
  text(win ? 'TABLE TAKEN' : 'TABLE LOST', 640, 258, 72,
    win ? '#ffd166' : '#ffb4a2', 'center');
  text(win ? 'Mabel keeps your Dragon. You keep the harbour.'
           : 'Your own gifts beat you. Mabel collects.',
    640, 306, 25, '#fff', 'center');
  text('FINAL  YOU ' + state.score + '  —  RIVAL ' + state.rivalScore,
    640, 368, 36, '#fff', 'center');
  const grade = gradeFor(state.score, state.rivalScore, TABLES[state.table]);
  text('GRADE ' + grade + ' · tricks won ' + state.tricksWon + '/' + TABLES[state.table].tricks +
    ' · best combo +' + state.bestCombo + ' · gifts given ' + state.giftsGiven +
    ' · gifts reclaimed ' + state.giftsReclaimed,
    640, 410, 21, '#d9a441', 'center');
  if (win && state.relicWon)
    text('Relic drafted: ' + state.relicWon.name + ' — ' + state.relicWon.text,
      640, 444, 20, '#bcd6e4', 'center');
  campaignStrip(578);
  text('CAMPAIGN 72 TABLES · 18 BOSSES · ' + (win
    ? 'next rival: ' + nextRivalName(state.table)
    : 'rematch Mabel — reclaim your gifts'), 640, 622, 19, '#f7ead2', 'center');
  footer();
}
