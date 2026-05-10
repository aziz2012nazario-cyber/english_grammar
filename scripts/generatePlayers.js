import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randEl = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Helpers for generation
const firstNames = ["Cristiano", "Lionel", "Kylian", "Erling", "Kevin", "Virgil", "Alisson", "Thibaut", "Luka", "Karim", "Zinedine", "Pele", "Diego", "Johan", "Paolo", "Franz", "Ronaldo", "Ronaldinho", "Sergio", "Toni"];
const lastNames = ["Ronaldo", "Messi", "Mbappe", "Haaland", "De Bruyne", "van Dijk", "Becker", "Courtois", "Modric", "Benzema", "Zidane", "Maradona", "Cruyff", "Maldini", "Beckenbauer", "Nazario", "Gaucho", "Ramos", "Kroos"];
const clubs = ["Real Madrid", "Barcelona", "Manchester City", "Manchester United", "Liverpool", "Arsenal", "Bayern Munich", "PSG", "Juventus", "AC Milan", "Inter", "Chelsea"];
const leagues = ["Premier League", "La Liga", "Serie A", "Bundesliga", "Ligue 1", "Icons League"];
const nations = ["Brazil", "Argentina", "France", "England", "Spain", "Germany", "Italy", "Portugal", "Netherlands", "Belgium"];

const generatePlayer = (id, baseType, positionCategory) => {
  const isIcon = baseType === 'Icon' || baseType === 'Hero';
  const name = `${randEl(firstNames)} ${randEl(lastNames)}`;
  const rating = isIcon ? randInt(88, 99) : randInt(75, 94);
  const rarity = isIcon ? (Math.random() > 0.5 ? 'Icon' : 'Hero') : (rating >= 85 ? 'Elite' : 'Gold');
  
  let position;
  let alt_positions = [];
  if (positionCategory === 'GK') {
    position = 'GK';
  } else if (positionCategory === 'DEF') {
    position = randEl(['CB', 'LB', 'RB', 'LWB', 'RWB']);
    if (position === 'CB') alt_positions = ['CDM'];
    else if (position === 'LB' || position === 'LWB') alt_positions = ['LWB', 'LM'];
    else alt_positions = ['RWB', 'RM'];
  } else if (positionCategory === 'MID') {
    position = randEl(['CDM', 'CM', 'CAM', 'LM', 'RM']);
    if (position === 'CDM' || position === 'CM') alt_positions = ['CAM', 'CDM', 'CM'].filter(p => p !== position);
    else if (position === 'LM') alt_positions = ['LW', 'LWB'];
    else if (position === 'RM') alt_positions = ['RW', 'RWB'];
    else alt_positions = ['CM', 'CF'];
  } else if (positionCategory === 'ATT') {
    position = randEl(['LW', 'RW', 'ST', 'CF']);
    if (position === 'ST') alt_positions = ['CF'];
    else if (position === 'CF') alt_positions = ['ST', 'CAM'];
    else if (position === 'LW') alt_positions = ['LM', 'ST'];
    else if (position === 'RW') alt_positions = ['RM', 'ST'];
  }

  // Use DiceBear or similar placeholder API for avatar based on name
  // Note: ui-avatars.com is common, but let's use dicebear initials or sports styled if possible
  // Using a realistic sports avatar placeholder style, or a sleek initials one.
  const imageUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=020617&color=ffd700&size=256&bold=true&font-size=0.4`;

  return {
    id: `P_${id.toString().padStart(4, '0')}`,
    name,
    image: imageUrl,
    rating,
    rarity,
    position,
    alt_positions,
    nation: randEl(nations),
    club: isIcon ? 'Icons FC' : randEl(clubs),
    league: isIcon ? 'Icons League' : randEl(leagues),
    retired: isIcon,
    height: randInt(165, 198),
    weight: randInt(60, 95),
    preferred_foot: Math.random() > 0.75 ? 'Left' : 'Right',
    weak_foot: randInt(2, 5),
    skill_moves: randInt(2, 5),
    work_rate_attack: randEl(['Low', 'Medium', 'High']),
    work_rate_defense: randEl(['Low', 'Medium', 'High']),
    stats: {
      pace: randInt(rating - 15, rating + 5),
      shooting: randInt(rating - 20, rating + 5),
      passing: randInt(rating - 15, rating + 5),
      dribbling: randInt(rating - 15, rating + 5),
      defending: positionCategory === 'DEF' ? randInt(rating - 5, rating + 5) : randInt(30, rating - 10),
      physical: randInt(rating - 15, rating + 5),
    },
    detailed_stats: {
      acceleration: randInt(60, 99),
      sprint_speed: randInt(60, 99),
      finishing: randInt(40, 99),
      long_shots: randInt(40, 99),
      shot_power: randInt(50, 99),
      positioning: randInt(50, 99),
      volleys: randInt(40, 99),
      penalties: randInt(50, 99),
      vision: randInt(50, 99),
      crossing: randInt(40, 99),
      short_passing: randInt(60, 99),
      long_passing: randInt(50, 99),
      curve: randInt(40, 99),
      agility: randInt(50, 99),
      balance: randInt(50, 99),
      reactions: randInt(60, 99),
      ball_control: randInt(60, 99),
      composure: randInt(60, 99),
      interceptions: randInt(30, 99),
      marking: randInt(30, 99),
      standing_tackle: randInt(30, 99),
      sliding_tackle: randInt(30, 99),
      jumping: randInt(50, 99),
      stamina: randInt(60, 99),
      strength: randInt(50, 99),
      aggression: randInt(40, 99),
    },
    gk_stats: positionCategory === 'GK' ? {
      diving: randInt(rating - 5, rating + 5),
      handling: randInt(rating - 5, rating + 5),
      kicking: randInt(rating - 10, rating + 5),
      reflexes: randInt(rating - 5, rating + 5),
      positioning_gk: randInt(rating - 5, rating + 5),
    } : undefined,
    performance: {
      matches: randInt(0, 500),
      goals: randInt(0, 300),
      assists: randInt(0, 150),
      clean_sheets: randInt(0, 100),
      yellow_cards: randInt(0, 50),
      red_cards: randInt(0, 5),
      average_rating: (Math.random() * 3 + 6).toFixed(1), // 6.0 to 9.0
    },
    market: {
      price: isIcon ? randInt(1000000, 15000000) : randInt(1000, 500000),
      price_change: randInt(-5000, 5000),
      trend: randEl(['up', 'down', 'stable']),
      supply: randInt(1, 100),
      demand: randInt(1, 100),
    },
    meta: {
      release_type: 'Base',
      card_color: isIcon ? 'gold' : 'blue',
      event: 'None',
      is_tradeable: true,
    }
  };
};

const generateAllPlayers = () => {
  const players = [];
  let currentId = 1;

  // 100 GKs
  for (let i = 0; i < 100; i++) {
    players.push(generatePlayer(currentId++, i < 50 ? 'Icon' : 'Modern', 'GK'));
  }

  // 300 DEF
  for (let i = 0; i < 300; i++) {
    players.push(generatePlayer(currentId++, i < 150 ? 'Icon' : 'Modern', 'DEF'));
  }

  // 300 MID
  for (let i = 0; i < 300; i++) {
    players.push(generatePlayer(currentId++, i < 150 ? 'Icon' : 'Modern', 'MID'));
  }

  // 300 ATT
  for (let i = 0; i < 300; i++) {
    players.push(generatePlayer(currentId++, i < 150 ? 'Icon' : 'Modern', 'ATT'));
  }

  return players;
};

const players = generateAllPlayers();

const dataDir = path.join(__dirname, '..', 'src', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

fs.writeFileSync(path.join(dataDir, 'players.json'), JSON.stringify(players, null, 2));
console.log(`Successfully generated ${players.length} players in src/data/players.json`);
