// TRAITOR'S TABLE — world data: suits, rivals, campaign tables, events, relics
// The law of the house: 1 PLAYED = 1 GIFTED TO THE RIVAL. Every card you
// win a trick with crosses the table and joins the rival's hand, so the
// strongest card in your hand is also the strongest weapon you can hand over.

const SUITS = [
  { id: 'ember', name: 'Ember', color: '#e4572e', dark: '#7a2410', pale: '#f6c39a' },
  { id: 'tide',  name: 'Tide',  color: '#2e86ab', dark: '#123c52', pale: '#a8d3e6' },
  { id: 'thorn', name: 'Thorn', color: '#5a9367', dark: '#23402c', pale: '#bcd8b8' },
  { id: 'gilt',  name: 'Gilt',  color: '#d9a441', dark: '#6e4d10', pale: '#f2dda8' },
  { id: 'velvet',name: 'Velvet',color: '#c2187a', dark: '#5e0a3a', pale: '#f3b8d8' },
  { id: 'onyx',  name: 'Onyx',  color: '#7c5cd6', dark: '#2a1a5e', pale: '#cdbcf5' },
  { id: 'ivory', name: 'Ivory', color: '#b8a888', dark: '#5c4f33', pale: '#efe6cf' },
  { id: 'crimson',name:'Crimson',color:'#c0392b', dark: '#5e130d', pale: '#f0b8ae' },
];

// Card faces climb in menace: a Spark is a nuisance, the Traitor ends tables.
const CARD_NAMES = [
  'Spark', 'Pebble', 'Lantern', 'Dagger', 'Harbour', 'Bell',
  'Mirror', 'Widow', 'Comet', 'Serpent', 'Storm', 'Crown',
  'Throne', 'Leviathan', 'Cathedral', 'Eclipse', 'Dragon', 'Traitor',
  'Oracle', 'Regent', 'Sovereign', 'Abyss', 'Starfall', 'Worldbreaker',
  'Keykeeper', 'Widowmaker', 'High Priest', 'Leviathan King', 'Empress',
  'Archon', 'Starforge', 'Voidcaller', 'Godslayer', 'Eternity',
  'Housebreaker', 'First Traitor',
];
const MAX_VALUE = CARD_NAMES.length; // 36 faces, eight suits -> a 288-card deck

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
  'Countess of Collateral', 'The Last Croupier', 'Sister Velvetine',
  'The Onyx Banker', 'Captain Moondeal', 'Lady Counterfeit',
  'Brother Long Odds', 'The Gilt Inquisitor', 'Mina Maskmaker',
  'The Harbour Widow', 'Silas Velvet-Tongue', 'Queen of Small Print',
  'The Drowned Croupier', 'Father Jackpot', 'Odile the Underdealer',
  'The Porcelain Banker', 'Rook of Velvet Row', 'Madame Moonfall',
  'The Final Auditor', 'Caspar Counterfeit', 'Sister of Collateral',
  'The Velvet Undertaker', 'Noor of the Ninth Table', 'The Onyx Duchess',
  'The Velvet Auditor', 'Sister Moondeal',
  'Her Majesty the House',
];

// Second league: 72 house champions, each a named house + epithet.
const HOUSE_NAMES=['Ashford','Velvetine','Onyxgate','Giltmere','Thornwick','Tidefall','Emberlyn','Mooncrest','Saltspire','Ivoryhall','Crimsonford','Nightingale'];
const HOUSE_TITLES=['the Undealt','of the Long Table','the Gift-Taker','of Nine Debts','the Last Bidder','of the Velvet Court'];
for (const h of HOUSE_NAMES) for (const t of HOUSE_TITLES) RIVALS.push(h+' '+t);

// How each rival thinks. The plan is printed on the table (open plan), so
// the player prices the gift against a known answer, never a hidden one.
const RIVAL_TRAITS = [
  'answers with her highest card', 'hoards pairs for the combo',
  'feeds you weak gifts early', 'mirrors your suit', 'never wastes a Crown',
  'attacks when behind', 'protects a triple at all costs',
  'plays the cheapest winning card', 'sacrifices low cards to bait gifts',
  'protects her trump suit', 'chases the contract bonus',
  'never gifts a court card back',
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
  { name: 'Velvet Curtain', text: 'Velvet cards count +3 this table', suitBonus: ['velvet', 3] },
  { name: 'Onyx Eclipse',   text: 'Onyx cards count +3 this table', suitBonus: ['onyx', 3] },
  { name: 'Masked Ball',    text: 'combo pair pays +10 instead of +5', comboPair: 10 },
  { name: 'Moon Auction',   text: 'every trick is worth +7 more', trickBonus: 7 },
  { name: 'Velvet Tax',     text: 'Velvet cards +2, tricks +2', suitBonus: ['velvet', 2], trickBonus: 2 },
  { name: 'Onyx Tithe',     text: 'Onyx cards +2, combo pair +8', suitBonus: ['onyx', 2], comboPair: 8 },
  { name: 'Grand Confession',text: 'losing a trick costs 3 less life', mercy: 3 },
  { name: 'Chandelier Hour',text: 'combo triple pays +24 instead of +12', comboTriple: 24 },
  { name: 'Six Suits Waltz',text: 'every trick is worth +4 more', trickBonus: 4 },
  { name: 'Traitor Waltz',  text: 'combo pair +9, triple +20', comboPair: 9, comboTriple: 20 },
  { name: 'House Dividend', text: 'every trick is worth +8 more', trickBonus: 8 },
  { name: 'Final Curtain',  text: 'combo pair +10, triple +24, tricks +4', comboPair: 10, comboTriple: 24, trickBonus: 4 },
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
  { name: 'Velvet Mask',    text: 'Velvet gifts return after one trick' },
  { name: 'Onyx Signet',    text: 'Onyx combo pair pays +4 more' },
  { name: 'Chandelier Prism',text: 'draft offers six cards, not three' },
  { name: 'Moon Ledger',    text: 'contract bonus pays double' },
  { name: 'Gilt Chandelier',text: 'boss tables start at +15 score' },
  { name: 'Maskmaker Tools',text: 'swap one drafted card each table' },
  { name: 'Onyx Hourglass', text: 'daily table starts at +12 score' },
  { name: 'Velvet Deed',    text: 'first court gift each table is free' },
  { name: 'Auction Gavel',  text: 'winning by 1 pays +10 score' },
  { name: 'Sixth Suit Key', text: 'trump gifts count +2 for you' },
  { name: 'Curtain Call',   text: 'final trick pays double combo' },
  { name: 'Crown of the House',text: 'grade S needs 12 fewer points' },
];

const ACHIEVEMENTS = [
  'First Betrayal', 'Win With a Gift', 'Pair of Traitors', 'Triple Cross',
  'Beat a Boss', 'Daily Table', 'Clean Sweep', 'Comeback',
  'Dragon Dealer', 'Worldbreaker', 'Twelve Bosses', 'Gilt Hoard',
  'Tide Turner', 'Thorn Crown', 'Ember Saint', 'House Itself',
  'Velvet Victor', 'Onyx Oracle', 'Six Suits', 'Contract Killer',
  'Trump Thief', 'Masked Ball', 'Chandelier', 'Seventy-Two Tables',
];

// 12 contracts: a priced side-bet printed before the first trick.
// bonus pays into every won trick while the contract holds.
const CONTRACTS = [
  { name: 'Win by a Whisker', text: 'win a trick by 3 or less: +6', bonus: 6 },
  { name: 'Gift the Dragon',  text: 'gift a 17+ card and still win: +8', bonus: 8 },
  { name: 'Cheap Seats',      text: 'win with a card under 8: +5', bonus: 5 },
  { name: 'Trump Thief',      text: 'win with trump, gift it back: +6', bonus: 6 },
  { name: 'Pair of Traitors', text: 'cash a combo pair: +5', bonus: 5 },
  { name: 'Triple Cross',     text: 'cash a combo triple: +9', bonus: 9 },
  { name: 'Feed the Beast',   text: 'lose early, win late: +7', bonus: 7 },
  { name: 'Court Intrigue',   text: 'win with a court card 15+: +6', bonus: 6 },
  { name: 'Velvet Touch',     text: 'win with Velvet: +6', bonus: 6 },
  { name: 'Onyx Oath',        text: 'win with Onyx: +6', bonus: 6 },
  { name: 'Clean Hands',      text: 'never gift above 12: +8', bonus: 8 },
  { name: 'House Rules',      text: 'beat the boss target: +10', bonus: 10 },
];

// 36 more house events: every suit, combo, mercy and stakes twist priced.
for (const s of SUITS) TABLE_EVENTS.push({name:s.name+' Ascendant',text:s.name+' cards count +4 this table',suitBonus:[s.id,4]});
for (let i=0;i<10;i++) TABLE_EVENTS.push({name:'Grand Stakes '+(i+1),text:'every trick is worth +'+(4+i)+' more',trickBonus:4+i});
for (let i=0;i<9;i++) TABLE_EVENTS.push({name:'Traitor Waltz '+(i+2),text:'combo pair +'+(8+i)+', triple +'+(16+i*2),comboPair:8+i,comboTriple:16+i*2});
for (let i=0;i<9;i++) TABLE_EVENTS.push({name:'Mercy Court '+(i+1),text:'losing a trick costs '+(1+i%3)+' less life',mercy:1+i%3});
// 36 more relics drafted from boss tables.
const RELIC_A=['Gilded','Velvet','Onyx','Ivory','Crimson','Moonlit','Ember','Harbour','Thorn'];
const RELIC_B=['Chalice','Sceptre','Mirror','Ledger','Key','Crown','Mask','Bell'];
for (const a of RELIC_A) for (const b of RELIC_B.slice(0,4))
  RELICS.push({name:a+' '+b,text:'boss tricks pay +3, combo pair +1 more'});
// 24 more contracts, conditions evaluated in deck.js by kind.
const CONTRACT_KINDS=[['margin','win by 5 or less',6],['big','gift a 20+ card and win',9],['cheap','win with a card under 10',6],['trump','win with trump',7],['pair','cash a combo pair',6],['triple','cash a combo triple',10],['court','win with a court card 18+',7],['clean','never gift above 14',9]];
for (const s of SUITS) CONTRACTS.push({name:s.name+' Oath',text:'win with '+s.name+': +7',bonus:7,kind:'suit',suit:s.id});
for (let i=0;i<16;i++){const k=CONTRACT_KINDS[i%8];CONTRACTS.push({name:'House Contract '+(i+1),text:k[1]+': +'+k[2],bonus:k[2],kind:k[0]});}
ACHIEVEMENTS.push('Eight Suits','288 Cards','Bid Made','Bid Broken','Chain x3','Chain x5','Gift Ledger','House Champion','Ivory Key','Crimson Heart','Grand Stakes','Mercy Court','144 Tables','48 Bosses','Mode Master','Bidding War','Partner Betrayed','Suit Mastery','Mythic Gift','First Traitor','Voidcaller','Godslayer','Eternity','Housebreaker');
// 8 modes rotate per table; modifiers are applied in resolveTrick.
const MODES=[
 {name:'CLASSIC',text:'the law, unbent',trick:0,chain:2},
 {name:'BIDDING',text:'call your tricks, bonus if exact',trick:0,chain:2,bid:12},
 {name:'HIGH ROLLER',text:'every trick +6, life costs double',trick:6,chain:2,life:2},
 {name:'CHAIN TABLE',text:'win streaks pay +4 per link',trick:0,chain:4},
 {name:'SUDDEN DEATH',text:'first gift above 20 ends it',trick:3,chain:2},
 {name:'PARTNER TABLE',text:'your partner feeds you gifts',trick:2,chain:3},
 {name:'TRUMP WAR',text:'trump counts +6 instead of +3',trick:0,chain:2,trump:6},
 {name:'GRAND FINAL',text:'tricks +8, chain +5, bid pays 20',trick:8,chain:5,bid:20},
];

// 144 campaign tables: targets climb, hands widen, 18 bosses (every fourth).
// Trump rotates through all six suits; trump cards count +3 (see deck.js).
const TABLES = RIVALS.map((rival, i) => ({
  n: i + 1,
  rival,
  trait: RIVAL_TRAITS[i % RIVAL_TRAITS.length],
  event: TABLE_EVENTS[i % TABLE_EVENTS.length],
  contract: CONTRACTS[i % CONTRACTS.length],
  mode: MODES[i % MODES.length],
  trump: SUITS[(i + 2) % SUITS.length].id,
  target: 34 + i * 2,
  hand: 5 + (i > 5 ? 1 : 0),
  tricks: 8 + Math.floor(i / 12),
  boss: i % 3 === 2,
}));

function suitOf(card) { return SUITS.find(s => s.id === card.suit); }
function cardName(suit, value) { return CARD_NAMES[value - 1] + ' of ' + suit.name; }
function cardCost(value) { return Math.ceil(value / 6); }
