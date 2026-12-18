// TRAITOR'S TABLE — world data: suits, rivals, campaign tables, events, relics
// The law of the house: 1 PLAYED = 1 GIFTED TO THE RIVAL. Every card you
// win a trick with crosses the table and joins the rival's hand, so the
// strongest card in your hand is also the strongest weapon you can hand over.

const SUITS = [
  { id: 'ember', name: 'Ember', color: '#e4572e', dark: '#7a2410', pale: '#f6c39a' },
  { id: 'tide',  name: 'Tide',  color: '#2e86ab', dark: '#123c52', pale: '#a8d3e6' },
  { id: 'thorn', name: 'Thorn', color: '#5a9367', dark: '#23402c', pale: '#bcd8b8' },
  { id: 'gilt',  name: 'Gilt',  color: '#d9a441', dark: '#6e4d10', pale: '#f2dda8' },
];

// Card faces climb in menace: a Spark is a nuisance, the Traitor ends tables.
const CARD_NAMES = [
  'Spark', 'Pebble', 'Lantern', 'Dagger', 'Harbour', 'Bell',
  'Mirror', 'Widow', 'Comet', 'Serpent', 'Storm', 'Crown',
  'Throne', 'Leviathan', 'Cathedral', 'Eclipse', 'Dragon', 'Traitor',
  'Oracle', 'Regent', 'Sovereign', 'Abyss', 'Starfall', 'Worldbreaker',
];
const MAX_VALUE = CARD_NAMES.length; // 24 faces, four suits -> a 96-card deck

const RIVALS = [
  'Mabel the Dealer', 'Tobias Coin-Eye', 'Juniper Sharp', 'Oskar the Quiet',
  'Widow Vane', 'Captain Rook', 'Sister Bluff', 'Old Fenwick',
  'Madame Sable', 'Brother Cut', 'The Harbourmaster', 'Queen of Debts',
  'Pell the Mute', 'Auntie Grudge', 'Silas Nine-Fingers', 'The Cartographer',
  'Mother Ledger', 'Hob the Lantern', 'Vesperine', 'Captain Salt',
  'The Undertaker', 'Ivo the Patient', 'Duchess of Ash', 'The Final Dealer',
  'Caspar the Gilded', 'Mother of Masks', 'Rook of the Ninth Pier',
  'Selene Cardsharp', 'The Velvet Bailiff', 'Odessa Nine-Lives',
  'Father Counterfeit', 'The Gilt Widower', 'Marisol the Knife',
  'Baron of Borrowed Luck', 'The Ivory Confessor', 'Tomas Two-Tongues',
  'Lady Penumbra', 'The Salt Duchess', 'Emrys the Undealt',
  'Madame Roulette', 'The Porcelain Shark', 'Viktor Vowbreaker',
  'Sister of the Long Odds', 'The Amber Magistrate', 'Noor the Night Clerk',
  'Countess of Collateral', 'The Last Croupier', 'Her Majesty the House',
];

// How each rival thinks. The plan is printed on the table (open plan), so
// the player prices the gift against a known answer, never a hidden one.
const RIVAL_TRAITS = [
  'answers with her highest card', 'hoards pairs for the combo',
  'feeds you weak gifts early', 'mirrors your suit', 'never wastes a Crown',
  'attacks when behind', 'protects a triple at all costs',
  'plays the cheapest winning card',
];

// One named house event per table: a real rule twist, not footer dressing.
const TABLE_EVENTS = [
  { name: 'Candle Tax',     text: 'combo pair pays +7 instead of +5', comboPair: 7 },
  { name: 'Low Tide',       text: 'Tide cards count +2 this table', suitBonus: ['tide', 2] },
  { name: 'Thorn Hedge',    text: 'losing a trick costs 1 less life', mercy: 1 },
  { name: 'Gilt Rush',      text: 'Gilt cards count +2 this table', suitBonus: ['gilt', 2] },
  { name: 'Ember Draft',    text: 'Ember cards count +2 this table', suitBonus: ['ember', 2] },
  { name: 'Quiet Room',     text: 'combo triple pays +16 instead of +12', comboTriple: 16 },
  { name: "Widow's Mercy",  text: 'losing a trick costs 1 less life', mercy: 1 },
  { name: 'High Stakes',    text: 'every trick is worth +3 more', trickBonus: 3 },
  { name: 'Velvet Hour',    text: 'combo pair pays +8 instead of +5', comboPair: 8 },
  { name: 'Drowned Bell',   text: 'Tide cards count +3 this table', suitBonus: ['tide', 3] },
  { name: 'Ash Wednesday',  text: 'Ember cards count +3 this table', suitBonus: ['ember', 3] },
  { name: 'Rose Tax',       text: 'Thorn cards count +3 this table', suitBonus: ['thorn', 3] },
  { name: 'Golden Hour',    text: 'Gilt cards count +3 this table', suitBonus: ['gilt', 3] },
  { name: 'Confession',     text: 'losing a trick costs 2 less life', mercy: 2 },
  { name: 'House Cut',      text: 'every trick is worth +5 more', trickBonus: 5 },
  { name: 'Twin Candles',   text: 'combo pair pays +9 instead of +5', comboPair: 9 },
  { name: 'Triple Bell',    text: 'combo triple pays +20 instead of +12', comboTriple: 20 },
  { name: 'Salt Air',       text: 'Tide cards count +2, tricks +2', suitBonus: ['tide', 2], trickBonus: 2 },
  { name: 'Bankers Night',  text: 'every trick is worth +4 more', trickBonus: 4 },
  { name: 'Mercy of Masks', text: 'losing a trick costs 2 less life', mercy: 2 },
  { name: 'Crown Tithe',    text: 'combo pair pays +7, tricks +2', comboPair: 7, trickBonus: 2 },
  { name: 'Long Odds',      text: 'combo triple pays +18 instead of +12', comboTriple: 18 },
  { name: 'Final Table',    text: 'every trick is worth +6 more', trickBonus: 6 },
  { name: 'House Always',   text: 'combo pair +8, triple +18', comboPair: 8, comboTriple: 18 },
];

// Relics are drafted after boss tables and stay in the save file.
const RELICS = [
  { name: 'Loaded Candle',  text: 'combo pair +2 more, forever' },
  { name: 'Tide Ledger',    text: 'see the rival plan one trick earlier' },
  { name: 'Thorn Glove',    text: 'first lost trick each table is free' },
  { name: 'Gilt Tooth',     text: 'boss tables pay +10 score' },
  { name: 'Mirror Coin',    text: 'a gifted card returns after two tricks' },
  { name: 'Harbour Bell',   text: 'daily table starts at +5 score' },
  { name: "Widow's Veil",   text: 'the rival plan hides its suit' },
  { name: 'Serpent Ring',   text: 'triple combo also heals 2 life' },
  { name: 'Storm Chart',    text: 'draft offers four cards, not three' },
  { name: 'Crown Stamp',    text: 'grade S needs 5 fewer points' },
  { name: 'Eclipse Lens',   text: 'peek at one rival card each trick' },
  { name: "Traitor's Key",  text: 'the final table starts with your Dragon' },
  { name: 'Velvet Glove',   text: 'your first gift each table is free' },
  { name: 'Ivory Abacus',   text: 'combo pair +3 more, forever' },
  { name: 'Mask of Noor',   text: 'see both rival answers once a table' },
  { name: 'Amber Dice',     text: 'draft offers five cards, not three' },
  { name: 'Porcelain Fang', text: 'boss tricks pay +4 score' },
  { name: 'Ledger of Debts',text: 'reclaiming a gift heals 1 life' },
  { name: 'Night Clerk Pin',text: 'daily table grade needs 8 fewer' },
  { name: 'Collateral Crown',text: 'start each table at +8 score' },
  { name: 'Salt Compass',   text: 'Tide gifts return one trick sooner' },
  { name: 'Roulette Chip',  text: 'triple combo pays +6 more' },
  { name: 'Confessors Seal',text: 'first lost trick each boss is free' },
  { name: 'House Deed',     text: 'the house itself fears your Traitor' },
];

const ACHIEVEMENTS = [
  'First Betrayal', 'Win With a Gift', 'Pair of Traitors', 'Triple Cross',
  'Beat a Boss', 'Daily Table', 'Clean Sweep', 'Comeback',
  'Dragon Dealer', 'Worldbreaker', 'Twelve Bosses', 'Gilt Hoard',
  'Tide Turner', 'Thorn Crown', 'Ember Saint', 'House Itself',
];

// 48 campaign tables: targets climb, hands widen, 12 bosses (every fourth).
const TABLES = RIVALS.map((rival, i) => ({
  n: i + 1,
  rival,
  trait: RIVAL_TRAITS[i % RIVAL_TRAITS.length],
  event: TABLE_EVENTS[i % TABLE_EVENTS.length],
  target: 34 + i * 2,
  hand: 5 + (i > 5 ? 1 : 0),
  tricks: 8 + Math.floor(i / 4),
  boss: i % 4 === 3,
}));

function suitOf(card) { return SUITS.find(s => s.id === card.suit); }
function cardName(suit, value) { return CARD_NAMES[value - 1] + ' of ' + suit.name; }
function cardCost(value) { return Math.ceil(value / 6); }
