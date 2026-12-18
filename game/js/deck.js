// Deck building, trick arithmetic and the draft.
// A trick is priced in the open: both card values, the combo your hand
// is holding, and the table event. The dilemma card on the cover shows
// exactly the numbers resolveTrick will pay — no hidden arithmetic.

function seededRandom(seed) {
  let s = seed % 2147483648;
  return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
}

function makeCard(suit, value) {
  return { suit: suit.id, value, name: cardName(suit, value), cost: cardCost(value) };
}

function makeDeck(seed) {
  const rnd = seededRandom(seed);
  const deck = [];
  for (const suit of SUITS)
    for (let v = 1; v <= MAX_VALUE; v++) deck.push(makeCard(suit, v));
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

// The cover hand is dealt, not faked: the Dragon of Gilt (17) is the
// highest card the player holds, so the dilemma asks about the real
// strongest weapon — play it and arm Mabel, or hold it and lose the trick.
function coverHand() {
  const by = id => SUITS.find(s => s.id === id);
  return [
    makeCard(by('thorn'), 2),   // Pebble of Thorn
    makeCard(by('ember'), 4),   // Dagger of Ember
    makeCard(by('tide'), 6),    // Bell of Tide
    makeCard(by('gilt'), 9),    // Comet of Gilt
    makeCard(by('ember'), 13),  // Throne of Ember
    makeCard(by('gilt'), 17),   // Dragon of Gilt — the dilemma card
  ];
}

// Mabel's open plan, also dealt: her highest card is the Storm of Tide (11).
function coverRivalHand() {
  const by = id => SUITS.find(s => s.id === id);
  return [
    makeCard(by('ember'), 3), makeCard(by('thorn'), 5),
    makeCard(by('gilt'), 7),  makeCard(by('tide'), 8),
    makeCard(by('thorn'), 10), makeCard(by('tide'), 11),
  ];
}

function suitCounts(cards) {
  const counts = {};
  cards.forEach(c => counts[c.suit] = (counts[c.suit] || 0) + 1);
  return counts;
}

// Combo is read from the hand you keep: a pair of one suit pays +5,
// a triple +12, before the table event bends the numbers.
function comboBonus(cards, event) {
  const m = Math.max(0, ...Object.values(suitCounts(cards)));
  if (m >= 3) return (event && event.comboTriple) || 12;
  if (m === 2) return (event && event.comboPair) || 5;
  return 0;
}

function effectiveValue(card, event, table) {
  let v = card.value;
  if (event && event.suitBonus && event.suitBonus[0] === card.suit) v += event.suitBonus[1];
  if (table && table.trump === card.suit) v += (table.mode&&table.mode.trump)||3;
  return v;
}

// Contract side-bet: pays its bonus into a won trick when its condition holds.
function contractBonus(playerCard, rivalCard, combo, table) {
  if (!table || !table.contract) return 0;
  const c = table.contract, margin = playerCard.value - rivalCard.value;
  const holds =
    (c.name === 'Win by a Whisker' && margin >= 0 && margin <= 3) ||
    (c.name === 'Gift the Dragon' && playerCard.value >= 17) ||
    (c.name === 'Cheap Seats' && playerCard.value < 8) ||
    (c.name === 'Trump Thief' && playerCard.suit === table.trump) ||
    (c.name === 'Pair of Traitors' && combo >= 5 && combo < 12) ||
    (c.name === 'Triple Cross' && combo >= 12) ||
    (c.name === 'Court Intrigue' && playerCard.value >= 15) ||
    (c.name === 'Velvet Touch' && playerCard.suit === 'velvet') ||
    (c.name === 'Onyx Oath' && playerCard.suit === 'onyx') ||
    (c.name === 'Clean Hands' && playerCard.value <= 12) ||
    (c.kind==='suit' && playerCard.suit===c.suit) ||
    (c.kind==='margin' && margin>=0 && margin<=5) ||
    (c.kind==='big' && playerCard.value>=20) ||
    (c.kind==='cheap' && playerCard.value<10) ||
    (c.kind==='trump' && playerCard.suit===table.trump) ||
    (c.kind==='pair' && combo>=5 && combo<12) ||
    (c.kind==='triple' && combo>=12) ||
    (c.kind==='court' && playerCard.value>=18) ||
    (c.kind==='clean' && playerCard.value<=14);
  return holds ? c.bonus : 0;
}

// Resolve one trick. The winner scores both values plus combo; then the
// law fires — each played card crosses to the other hand.
function resolveTrick(playerCard, rivalCard, playerHand, event, table, chain) {
  const pv = effectiveValue(playerCard, event, table);
  const rv = effectiveValue(rivalCard, event, table);
  const win = pv >= rv;
  const combo = win ? comboBonus(playerHand, event) : 0;
  const contract = win ? contractBonus(playerCard, rivalCard, combo, table) : 0;
  const mode = (table && table.mode) || {trick:0,chain:2};
  const chainBonus = win ? (chain||0) * (mode.chain||2) : 0;
  const points = pv + rv + combo + contract + chainBonus + (win?mode.trick||0:0) + ((event && event.trickBonus) || 0);
  const lifeCost = Math.max(1, (Math.ceil(points / 4) - ((event && event.mercy) || 0)) * (mode.life||1));
  return { win, points, combo, contract, chainBonus, lifeCost, playerValue: pv, rivalValue: rv };
}

// Draft: choose 1 of 3 before the table. The drafted card joins your
// hand — and, by the law, will betray you the first time you play it.
function draftOffer(deck, count) {
  return deck.slice(0, count || 3);
}

function sortHand(cards) {
  return cards.slice().sort((a, b) => a.value - b.value);
}

function highestCard(cards) {
  return cards.reduce((best, c) => (c.value > best.value ? c : best), cards[0]);
}
