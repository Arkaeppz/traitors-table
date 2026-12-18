// Rival AI with an open plan. The rival never plays a hidden card:
// planText() prints what it will answer with, and chooseRivalCard()
// plays exactly that card, so the player's dilemma is arithmetic.

function rivalAnswerIndex(rivalHand, playerCard, trait) {
  const values = rivalHand.map(c => c.value);
  const highest = values.indexOf(Math.max(...values));
  if (!playerCard) return highest;
  // Cheapest winning card: spend the smallest card that still takes it.
  if (trait && trait.includes('cheapest')) {
    const winners = rivalHand
      .map((c, i) => [c.value, i])
      .filter(([v]) => v >= playerCard.value)
      .sort((a, b) => a[0] - b[0]);
    if (winners.length) return winners[0][1];
  }
  // Mirror the player's suit when the rival can.
  if (trait && trait.includes('mirrors')) {
    const same = rivalHand.findIndex(c => c.suit === playerCard.suit);
    if (same >= 0) return same;
  }
  // Hoard pairs: keep a paired suit intact, answer off-suit instead.
  if (trait && trait.includes('hoards')) {
    const counts = suitCounts(rivalHand);
    const loose = rivalHand
      .map((c, i) => [c.value, i])
      .filter(([, i]) => counts[rivalHand[i].suit] === 1)
      .sort((a, b) => b[0] - a[0]);
    if (loose.length) return loose[0][1];
  }
  return highest;
}

function chooseRivalCard(rivalHand, playerCard, trait) {
  return rivalHand[rivalAnswerIndex(rivalHand, playerCard, trait)];
}

// The printed plan. It names the actual answering card's suit and value,
// so "feed her a weak gift" is a priced decision, not a guess.
function planText(table, rivalHand) {
  const answer = highestCard(rivalHand);
  const first = table.rival.split(' ')[0];
  return first + ' ' + table.trait + ': ' + answer.name + ' ' + answer.value;
}

function planAdvice(playerHand, rivalHand) {
  const answer = highestCard(rivalHand);
  const mine = highestCard(playerHand);
  if (mine.value > answer.value)
    return 'Your ' + mine.name + ' ' + mine.value + ' beats it — then it arms her.';
  return 'Nothing you hold beats ' + answer.value + ' — feed a weak gift.';
}
