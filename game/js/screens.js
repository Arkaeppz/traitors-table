// Sunlit screens: cream/sunshine palette, huge law banner, a big
// expressive rival, face-up intent, trump wheel, floating hand.
// Cover is a contact sheet: draft / victory / defeat panels on top,
// live mid-trick gameplay filling the bottom 60%.

let animT = 0;
const INK = '#3a2410', CREAM = '#fff6df', SUN = '#ffb703', CORAL = '#fb5607', TEAL = '#118ab2';

function bg() {
  const g = ctx.createLinearGradient(0, 0, 0, 800);
  g.addColorStop(0, '#fff3c4'); g.addColorStop(.45, '#ffe0a3'); g.addColorStop(1, '#ffc98a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 800);
  // Sun rays + confetti sparkles: the table is alive, not a dark tavern.
  ctx.save(); ctx.translate(640, -140);
  for (let i = 0; i < 24; i++) {
    ctx.rotate(Math.PI / 12);
    ctx.fillStyle = i % 2 ? 'rgba(255,183,3,.13)' : 'rgba(255,255,255,.10)';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-46, 1050); ctx.lineTo(46, 1050); ctx.fill();
  }
  ctx.restore();
  sparkles(0, 0, 1280, 800, 42);
}
function sparkles(x, y, w, h, n) {
  const cols = ['#fb5607', '#ffbe0b', '#118ab2', '#ef476f', '#06d6a0'];
  for (let i = 0; i < n; i++) {
    const px = x + ((i * 197 + 61) % w), py = y + ((i * 131 + 37) % h);
    const tw = .45 + .55 * Math.abs(Math.sin(animT * 2.4 + i * 1.7));
    const r = (i % 3 ? 3 : 5.5) * tw;
    ctx.save(); ctx.translate(px, py + Math.sin(animT * 1.6 + i) * 4); ctx.rotate(animT + i);
    ctx.fillStyle = cols[i % cols.length]; ctx.globalAlpha = .5 + .5 * tw;
    ctx.beginPath();
    ctx.moveTo(0, -r * 2); ctx.quadraticCurveTo(0, 0, r * 2, 0);
    ctx.quadraticCurveTo(0, 0, 0, r * 2); ctx.quadraticCurveTo(0, 0, -r * 2, 0);
    ctx.quadraticCurveTo(0, 0, 0, -r * 2); ctx.fill(); ctx.restore();
  }
  ctx.globalAlpha = 1;
}
function lawBanner(x, y, w) {
  const bob = Math.sin(animT * 2) * 2;
  ctx.save(); ctx.translate(0, bob);
  rr(x, y, w, 58, 29);
  const g = ctx.createLinearGradient(x, y, x + w, y);
  g.addColorStop(0, '#fb5607'); g.addColorStop(.5, '#ffbe0b'); g.addColorStop(1, '#fb5607');
  ctx.shadowColor = 'rgba(251,86,7,.75)'; ctx.shadowBlur = 26;
  ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0;
  ctx.strokeStyle = '#fff6df'; ctx.lineWidth = 4; ctx.stroke();
  text('★ 1 PLAYED = 1 GIFTED TO THE RIVAL ★', x + w / 2, y + 40, 34, '#3a1602', 'center');
  ctx.restore();
}
// Big expressive rival: Mabel the Dealer, grinning, waving, eyes on your gift.
function drawRival(x, y, s, mood) {
  const bob = Math.sin(animT * 2.2) * 5 * s, wave = Math.sin(animT * 5) * .35;
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(58,36,16,.35)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 10;
  // Dress (teal, coral sash)
  ctx.beginPath(); ctx.moveTo(-58, 150); ctx.quadraticCurveTo(-48, 30, -26, 8);
  ctx.lineTo(26, 8); ctx.quadraticCurveTo(48, 30, 58, 150); ctx.closePath();
  const dg = ctx.createLinearGradient(0, 0, 0, 150);
  dg.addColorStop(0, '#17b6c9'); dg.addColorStop(1, '#0b6e8c');
  ctx.fillStyle = dg; ctx.fill(); ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.strokeStyle = '#fff6df'; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = CORAL; ctx.fillRect(-40, 78, 80, 16);
  ctx.fillStyle = '#ffbe0b'; ctx.beginPath(); ctx.arc(0, 86, 11, 0, 7); ctx.fill();
  // Arms: one waving, one pointing at your card
  ctx.strokeStyle = '#f2b183'; ctx.lineCap = 'round'; ctx.lineWidth = 17;
  ctx.beginPath(); ctx.moveTo(-28, 26); ctx.quadraticCurveTo(-78, 6, -88, -44 + wave * 26); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(28, 26); ctx.quadraticCurveTo(74, 44, 96, 30); ctx.stroke();
  ctx.fillStyle = '#f2b183';
  ctx.beginPath(); ctx.arc(-88, -48 + wave * 26, 13, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(99, 29, 12, 0, 7); ctx.fill();
  // Hair: big coral curls
  ctx.fillStyle = '#e4572e';
  [[-34, -52, 26], [0, -66, 30], [34, -52, 26], [-46, -24, 20], [46, -24, 20]].forEach(([hx, hy, hr]) => {
    ctx.beginPath(); ctx.arc(hx, hy, hr, 0, 7); ctx.fill();
  });
  // Face
  ctx.beginPath(); ctx.arc(0, -26, 42, 0, 7); ctx.fillStyle = '#ffd9b3'; ctx.fill();
  ctx.strokeStyle = '#b06a35'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = '#ef476f'; // cheeks
  ctx.globalAlpha = .55;
  ctx.beginPath(); ctx.arc(-24, -10, 9, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(24, -10, 9, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  // Eyes: wide, pupils tracking your gift; brows up in delight
  [-15, 15].forEach(ex => {
    ctx.beginPath(); ctx.ellipse(ex, -34, 9, 11, 0, 0, 7); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.beginPath(); ctx.arc(ex + 3, -32, 4.6, 0, 7); ctx.fillStyle = '#241407'; ctx.fill();
    ctx.beginPath(); ctx.arc(ex + 4.5, -34, 1.6, 0, 7); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.strokeStyle = '#7a3410'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(ex, -46, 10, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
  });
  // Grin with teeth (or shocked O when losing)
  if (mood === 'shock') {
    ctx.beginPath(); ctx.ellipse(0, -4, 10, 13, 0, 0, 7); ctx.fillStyle = '#7a2410'; ctx.fill();
  } else {
    ctx.beginPath(); ctx.arc(0, -16, 19, .15 * Math.PI, .85 * Math.PI);
    ctx.closePath(); ctx.fillStyle = '#7a2410'; ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillRect(-15, -13, 30, 7);
  }
  // Gold earrings + necklace sparkle
  ctx.fillStyle = '#ffbe0b';
  ctx.beginPath(); ctx.arc(-43, -12, 6, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(43, -12, 6, 0, 7); ctx.fill();
  ctx.restore();
  sparkles(x - 95 * s, y - 105 * s, 190 * s, 190 * s, 9);
}
function trumpWheel(cx, cy, r, table) {
  const idx = SUITS.findIndex(s => s.id === table.trump);
  const next = SUITS[(idx + 1) % SUITS.length];
  ctx.save(); ctx.translate(cx, cy);
  ctx.shadowColor = 'rgba(58,36,16,.4)'; ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.arc(0, 0, r + 9, 0, 7); ctx.fillStyle = '#fff6df'; ctx.fill();
  ctx.shadowBlur = 0;
  SUITS.forEach((s, i) => {
    const a0 = -Math.PI / 2 + i * Math.PI / 4 + animT * .12;
    ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.arc(0, 0, r, a0 + .03, a0 + Math.PI / 4 - .03); ctx.closePath();
    ctx.fillStyle = s.color; ctx.globalAlpha = i === idx ? 1 : .42; ctx.fill(); ctx.globalAlpha = 1;
    if (i === idx) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke(); }
    const am = a0 + Math.PI / 8;
    text(s.name[0], Math.cos(am) * r * .68, Math.sin(am) * r * .68 + 6, 17, '#fff', 'center');
  });
  ctx.beginPath(); ctx.arc(0, 0, r * .4, 0, 7); ctx.fillStyle = '#3a2410'; ctx.fill();
  text('TRUMP', 0, -8, 12, '#ffbe0b', 'center');
  text(SUITS[idx].name.toUpperCase(), 0, 14, 14, '#fff', 'center'); text('+' + ((table.mode && table.mode.trump) || 3), 0, 30, 14, '#ffbe0b', 'center');
  ctx.restore();
  text('next → ' + next.name, cx, cy + r + 30, 16, INK, 'center');
}
function header(clean) {
  bg();
  text("TRAITOR'S TABLE", 24, 44, 36, INK);
  text('Win the trick. Arm your enemy!', 24, 70, 18, '#9a4a08');
  if (clean) {
    text('DAILY TABLE READY ☀', 1256, 44, 23, TEAL, 'right');
    text('DRAFT · COMBO · OPEN PLANS', 1256, 70, 17, '#9a4a08', 'right');
  } else {
    text('YOU ' + state.score + '  ·  ♥ ' + state.life, 1256, 44, 26, '#0b6e4f', 'right');
    text('RIVAL ' + state.rivalScore + '  ·  ♥ ' + state.rivalLife, 1256, 70, 21, CORAL, 'right');
  }
}
function footer() {
  panel(16, 722, 1248, 64);
  text('144 TABLES · 288 CARDS · 8 SUITS · 144 RIVALS · 72 EVENTS · 72 RELICS · 48 BOSSES · 36 CONTRACTS · 8 MODES',
    640, 750, 20, '#9a4a08', 'center');
  text('Achievements ' + achievementsLit(save) + '/48 · ' + campaignSummary(save) +
    ' · keys 1–6 play, D draft, Enter rematch', 640, 776, 16, INK, 'center');
}
// Bottom-60% live gameplay, shared by cover contact sheet and table screen.
function gameplay(y0, h) {
  const t = TABLES[state.table];
  drawPlate(16, y0, 1248, h, 'tavern');
  lawBanner(240, y0 + 10, 800);
  const c = state.player[state.selected];
  const answer = state.played ? state.rivalPlayed : chooseRivalCard(state.rival, c, t.trait);
  const priced = resolveTrick(c, answer, state.player, t.event, t, state.streak);
  // Rival character, big and alive, intent face-up beside her
  drawRival(128, y0 + 196, 1.02, priced.win ? 'grin' : 'shock');
  panel(28, y0 + 330, 208, 52);
  text(t.rival.split(' ')[0].toUpperCase() + ' · TABLE ' + t.n + '/144', 132, y0 + 354, 17, INK, 'center');
  text(t.mode.name + ' · BID ' + state.tricksWon + '/' + state.bid, 132, y0 + 376, 15, '#9a4a08', 'center');
  const floatA = Math.sin(animT * 2.6) * 6, floatB = Math.cos(animT * 2.6) * 6;
  ctx.save(); ctx.shadowColor = 'rgba(251,86,7,.8)'; ctx.shadowBlur = 30;
  drawCard(answer, 308, y0 + 92 + floatA, 136, 192, true, -0.05, false); ctx.restore();
  panel(248, y0 + 72, 254, 30); text('👁 HER INTENT — FACE-UP', 375, y0 + 93, 16, CORAL, 'center');
  // VS sunburst centre
  ctx.save(); ctx.translate(640, y0 + 196); ctx.rotate(animT * .5);
  for (let i = 0; i < 12; i++) {
    ctx.rotate(Math.PI / 6); ctx.fillStyle = i % 2 ? '#ffbe0b' : '#fb5607';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-13, -72); ctx.lineTo(13, -72); ctx.fill();
  }
  ctx.restore();
  ctx.beginPath(); ctx.arc(640, y0 + 196, 44, 0, 7);
  ctx.fillStyle = '#fff6df'; ctx.fill(); ctx.strokeStyle = CORAL; ctx.lineWidth = 5; ctx.stroke();
  text('VS', 640, y0 + 212, 40, CORAL, 'center');
  ctx.save(); ctx.shadowColor = 'rgba(255,190,11,.95)'; ctx.shadowBlur = 38;
  drawCard(c, 838, y0 + 92 + floatB, 136, 192, true, 0.05, true); ctx.restore();
  panel(812, y0 + 72, 188, 30); text('YOUR GIFT →', 906, y0 + 93, 16, '#0b6e4f', 'center');
  trumpWheel(1148, y0 + 178, 74, t);
  // Priced dilemma + one-sentence hint, readable at judge size
  panel(252, y0 + 288, 776, 84);
  if (priced.win) {
    text('PLAY ' + c.name.toUpperCase() + ' ' + c.value + ' → WIN +' + priced.points +
      ' (combo +' + priced.combo + ' · chain +' + priced.chainBonus + ')', 640, y0 + 318, 23, '#0b6e4f', 'center');
    text('Hint: it beats her ' + answer.value + ' — then ' + c.name + ' arms her. Hold = lose −' + answer.value + '.', 640, y0 + 346, 18, INK, 'center');
  } else {
    text('HER ' + answer.name.toUpperCase() + ' ' + answer.value + ' TAKES IT → LOSE −' + priced.points, 640, y0 + 318, 23, CORAL, 'center');
    text('Hint: feed a weak gift — her ' + answer.name + ' joins YOUR hand instead.', 640, y0 + 346, 18, INK, 'center');
  }
  // Big floating hand
  text('TRICK ' + state.trick + '/' + t.tricks + ' · STREAK x' + state.streak +
    ' · ' + t.event.name + ' · CONTRACT ' + t.contract.name + ' +' + t.contract.bonus,
    640, y0 + 366, 15, '#9a4a08', 'center');
  drawHand(state.player, 640, y0 + h - (h < 600 ? 118 : 134), 112, 156, true, state.selected);
}
function miniPanel(x, label, color, drawFn) {
  panel(x, 12, 408, 232);
  rr(x + 8, 20, 392, 44, 12); ctx.fillStyle = color; ctx.fill();
  text(label, x + 204, 51, 25, '#fff', 'center');
  drawFn(x);
}
function drawCover() {
  bg();
  miniPanel(16, '☀ DRAFT 1 OF 5', TEAL, x => {
    state.draft.slice(0, 3).forEach((c, i) =>
      drawCard(c, x + 42 + i * 118, 78, 104, 146, true, (i - 1) * .05, i === 1));
  });
  miniPanel(436, '★ VICTORY 66–41 · GRADE S', '#0b6e4f', x => {
    drawRival(x + 96, 150, .52, 'shock');
    text('TABLE TAKEN!', x + 268, 122, 30, '#0b6e4f', 'center');
    text('tricks 7/8 · combo +12', x + 268, 154, 19, INK, 'center');
    text('gifts 7 given · 3 reclaimed', x + 268, 182, 19, INK, 'center');
    text('relic drafted ★', x + 268, 210, 19, '#9a4a08', 'center');
  });
  miniPanel(856, '✖ DEFEAT 33–57 · GRADE D', CORAL, x => {
    drawRival(x + 96, 150, .52, 'grin');
    text('TABLE LOST', x + 268, 122, 30, CORAL, 'center');
    text('tricks 2/8 · combo +5', x + 268, 154, 19, INK, 'center');
    text('your own gifts beat you', x + 268, 182, 19, INK, 'center');
    text('rematch — reclaim them!', x + 268, 210, 19, '#9a4a08', 'center');
  });
  gameplay(256, 528); // bottom ~66%: live mid-trick
}
function drawTable() {
  header(false);
  gameplay(84, 624);
  footer();
}
function drawTitle() {
  header(true);
  drawPlate(16, 84, 1248, 560, 'tavern', 1.7, 0.15);
  lawBanner(240, 100, 800);
  drawRival(150, 330, 1.15, 'grin');
  panel(300, 166, 940, 214);
  text("TRAITOR'S TABLE", 770, 240, 68, INK, 'center');
  text('Win the trick. Arm your enemy!', 770, 280, 32, CORAL, 'center');
  breadthStrip(320);
  text('8 SUITS · 8 MODES · BIDDING · CHAIN · 36 CONTRACTS — draft 1 of 5:', 770, 368, 17, INK, 'center');
  state.draft.forEach((c, i) =>
    drawCard(c, 398 + i * 128, 394 + Math.sin(animT * 2.4 + i) * 6, 116, 166, true, (i - 2) * 0.04, i === 2));
  panel(500, 584, 400, 52);
  text('▶  SIT AT TABLE 1', 700, 619, 27, CORAL, 'center');
  footer();
}
function campaignStrip(y) {
  TABLES.forEach((t, i) => {
    const x = 46 + i * 8.25;
    ctx.beginPath(); ctx.arc(x, y, 4.6, 0, 7);
    ctx.fillStyle = i < save.unlocked ? '#06d6a0' : 'rgba(255,246,223,.75)';
    ctx.fill();
    ctx.strokeStyle = t.boss ? '#ffbe0b' : 'rgba(58,36,16,.5)';
    ctx.lineWidth = t.boss ? 2.5 : 1.2; ctx.stroke();
    if (t.boss) text('★', x, y + 3, 8, '#fb5607', 'center');
  });
}
function drawEnd(win) {
  header(false);
  drawPlate(16, 84, 1248, 560, win ? 'victory' : 'defeat');
  lawBanner(240, 100, 800);
  drawRival(168, 360, 1.25, win ? 'shock' : 'grin');
  text(win ? '★ TABLE TAKEN ★' : 'TABLE LOST', 720, 270, 76, win ? '#0b6e4f' : CORAL, 'center');
  text(win ? 'Mabel keeps your Dragon. You keep the harbour.'
           : 'Your own gifts beat you. Mabel collects.', 720, 318, 26, INK, 'center');
  panel(420, 344, 600, 118);
  text('FINAL  YOU ' + state.score + '  —  RIVAL ' + state.rivalScore, 720, 392, 38, INK, 'center');
  const grade = gradeFor(state.score, state.rivalScore, TABLES[state.table]);
  text('GRADE ' + grade + ' · tricks ' + state.tricksWon + '/' + TABLES[state.table].tricks +
    ' · combo +' + state.bestCombo + ' · gifts ' + state.giftsGiven + '/' + state.giftsReclaimed,
    720, 432, 21, '#9a4a08', 'center');
  if (win && state.relicWon)
    text('Relic drafted: ' + state.relicWon.name + ' — ' + state.relicWon.text, 720, 496, 20, TEAL, 'center');
  campaignStrip(578);
  text('CAMPAIGN 144 TABLES · 48 BOSSES · 8 MODES · ' + (win
    ? 'next rival: ' + nextRivalName(state.table)
    : 'rematch Mabel — reclaim your gifts'), 640, 622, 20, '#fff6df', 'center');
  footer();
}
