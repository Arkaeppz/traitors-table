// TRAITOR'S TABLE engine: every card you play joins the rival's hand.
// Trick loop: pick a card, the rival answers per its open plan, the
// trick is priced by resolveTrick, then the law fires — both played
// cards cross the table into the other hand.

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const shot = new URLSearchParams(location.search).get('shot');
let save = loadSave();
let state;

function newMatch(tableIndex, seed) {
  const table = TABLES[tableIndex];
  const deck = makeDeck(seed + tableIndex * 97);
  const player = sortHand(deck.slice(0, table.hand));
  const rival = deck.slice(table.hand, table.hand * 2);
  return {
    screen: 'table',
    table: tableIndex,
    deck,
    player,
    rival,
    pile: deck.slice(table.hand * 2),
    score: 0, rivalScore: 0, life: 20, rivalLife: 20,
    trick: 1, tricksWon: 0, bestCombo: 0,
    giftsGiven: 0, giftsReclaimed: 0, streak: 0, bid: Math.ceil(table.tricks/2)+1, giftLedger: [],
    selected: player.length - 1, // the strongest card: the dilemma card
    played: null, rivalPlayed: null,
    plan: planText(table, rival),
    advice: planAdvice(player, rival),
    message: 'Choose a card. It betrays you next trick.',
    draft: draftOffer(deck.slice(24), 5),
    relicWon: null,
  };
}

// The cover state is a real mid-match position: score 27–31, trick 5,
// the Dragon of Gilt (17) selected because it is the highest card held,
// Mabel's open plan answering with her Storm of Tide (11).
function coverMatch() {
  const s = newMatch(0, 42);
  s.player = coverHand();
  s.rival = coverRivalHand();
  s.score = 27; s.rivalScore = 31;
  s.life = 20; s.rivalLife = 18;
  s.trick = 5; s.tricksWon = 3; s.streak = 2; s.bid = 5; s.giftLedger = ['Bell of Tide 6','Comet of Gilt 9'];
  s.selected = s.player.length - 1;
  s.plan = planText(TABLES[0], s.rival);
  s.advice = planAdvice(s.player, s.rival);
  return s;
}

function playCard(i) {
  if (state.screen !== 'table' || state.played) return;
  if (i < 0 || i >= state.player.length) return;
  const table = TABLES[state.table];
  const card = state.player.splice(i, 1)[0];
  const ri = rivalAnswerIndex(state.rival, card, table.trait);
  const rc = state.rival.splice(ri, 1)[0];
  state.played = card;
  state.rivalPlayed = rc;
  const result = resolveTrick(card, rc, state.player, table.event, table, state.streak);
  state.bestCombo = Math.max(state.bestCombo, result.combo);
  if (result.win) {
    state.score += result.points;
    state.rivalLife -= result.lifeCost;
    state.tricksWon++; state.streak++;
    state.giftsGiven++; state.giftLedger.push(card.name+' '+card.value);
    if (rc.value >= 12) state.giftsReclaimed++;
    unlockAchievement(save, 'First Betrayal');
    if (result.combo >= 12) unlockAchievement(save, 'Triple Cross');
    else if (result.combo >= 5) unlockAchievement(save, 'Pair of Traitors');
    state.message = 'You win +' + result.points + ' — your ' + card.name +
      ' now arms ' + table.rival + '.';
  } else {
    state.streak = 0; state.rivalScore += result.points;
    state.life -= result.lifeCost;
    state.giftsReclaimed++;
    state.message = 'You lose −' + result.points + ' — ' + rc.name +
      ' joins YOUR hand, ' + card.name + ' joins hers.';
  }
  draw();
  setTimeout(() => {
    // The law: played cards cross the table.
    state.rival.push(card);
    state.player.push(rc);
    state.player = sortHand(state.player);
    state.played = state.rivalPlayed = null;
    state.trick++;
    state.selected = state.player.length - 1;
    state.plan = planText(table, state.rival);
    state.advice = planAdvice(state.player, state.rival);
    if (state.trick > table.tricks || state.life <= 0 || state.rivalLife <= 0)
      finishMatch();
    draw();
  }, 1400);
}

function finishMatch() {
  const won = state.score >= state.rivalScore;
  state.screen = won ? 'win' : 'loss';
  const grade = gradeFor(state.score, state.rivalScore, TABLES[state.table]);
  state.relicWon = recordResult(save, state.table, grade, won);
  if (won && state.tricksWon === TABLES[state.table].tricks)
    unlockAchievement(save, 'Clean Sweep');
  persistSave(save);
}

function draw() {
  if (state.screen === 'cover') drawCover();
  else if (state.screen === 'title') drawTitle();
  else if (state.screen === 'win') drawEnd(true);
  else if (state.screen === 'loss') drawEnd(false);
  else drawTable();
}

// Screenshot states (?shot=1..4): cover, title/draft, win, loss —
// each with its own real numbers, never the same template twice.
state = coverMatch();
if (!shot || shot === '1') state.screen = 'cover';
if (!shot || shot === '1')
  save = Object.assign(defaultSave(), { unlocked: 4, ach: [1, 1, 0, 0, 0, 1, 0, 0] });
if (shot === '2') {
  state.screen = 'title';
  save = Object.assign(defaultSave(), { unlocked: 4, ach: [1, 1, 0, 0, 0, 1, 0, 0] });
}
if (shot === '3') {
  state.screen = 'win';
  state.score = 66; state.rivalScore = 41;
  state.tricksWon = 7; state.bestCombo = 12; state.streak = 4;
  state.giftsGiven = 7; state.giftsReclaimed = 3;
  save = Object.assign(defaultSave(), { unlocked: 5, ach: [1, 1, 1, 1, 0, 1, 0, 0] });
}
if (shot === '4') {
  state.screen = 'loss';
  state.score = 33; state.rivalScore = 57;
  state.tricksWon = 2; state.bestCombo = 5;
  state.giftsGiven = 6; state.giftsReclaimed = 1;
  save = Object.assign(defaultSave(), { unlocked: 4, ach: [1, 0, 1, 0, 0, 1, 0, 0] });
}
for (const k in plateImgs) plateImgs[k].onload = draw;
draw();
// Living table: floating cards, twinkling sparkles, waving rival.
(function loop(ts) { animT = ts / 1000; draw(); requestAnimationFrame(loop); })(0);

canvas.addEventListener('click', e => {
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * 1280 / r.width;
  const y = (e.clientY - r.top) * 800 / r.height;
  if (state.screen === 'title') { state = coverMatch();
if (!shot || shot === '1') state.screen = 'cover';
if (!shot || shot === '1')
  save = Object.assign(defaultSave(), { unlocked: 4, ach: [1, 1, 0, 0, 0, 1, 0, 0] }); draw(); return; }
  if (state.screen !== 'table') { state = newMatch(0, Date.now() % 100000); draw(); return; }
  if (y > 440 && y < 720) {
    const i = Math.round((x - 640) / (118 * 1.04) + (state.player.length - 1) / 2);
    if (i >= 0 && i < state.player.length) {
      if (state.selected === i) playCard(i);
      else { state.selected = i; draw(); }
    }
  }
});

addEventListener('keydown', e => {
  if (e.key >= '1' && e.key <= '6') playCard(+e.key - 1);
  if (e.key === 'd' || e.key === 'D') { state.screen = 'title'; draw(); }
  if (e.key === 'Enter' && state.screen !== 'table') {
    state = newMatch(0, Date.now() % 100000);
    draw();
  }
});
