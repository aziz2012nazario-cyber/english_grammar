export type Position = 'GK' | 'CB' | 'LB' | 'RB' | 'LWB' | 'RWB' | 'CDM' | 'CM' | 'CAM' | 'LM' | 'RM' | 'LW' | 'RW' | 'ST' | 'CF';
export type Rarity = 'Gold' | 'Elite' | 'Master' | 'Hero' | 'Icon' | 'TOTY' | 'Special Event';
export type WorkRate = 'Low' | 'Medium' | 'High';

export interface PlayerStats {
  pace: number;
  shooting: number;
  passing: number;
  dribbling: number;
  defending: number;
  physical: number;
}

export interface DetailedStats {
  acceleration: number;
  sprint_speed: number;
  finishing: number;
  long_shots: number;
  shot_power: number;
  positioning: number;
  volleys: number;
  penalties: number;
  vision: number;
  crossing: number;
  short_passing: number;
  long_passing: number;
  curve: number;
  agility: number;
  balance: number;
  reactions: number;
  ball_control: number;
  composure: number;
  interceptions: number;
  marking: number;
  standing_tackle: number;
  sliding_tackle: number;
  jumping: number;
  stamina: number;
  strength: number;
  aggression: number;
}

export interface GKStats {
  diving: number;
  handling: number;
  kicking: number;
  reflexes: number;
  positioning_gk: number;
}

export interface Player {
  id: string;
  name: string;
  image: string;
  rating: number;
  rarity: Rarity;
  position: Position;
  alt_positions: Position[];
  nation: string;
  club: string;
  league: string;
  retired: boolean;
  
  height: number;
  weight: number;
  preferred_foot: 'Left' | 'Right';
  weak_foot: 1 | 2 | 3 | 4 | 5;
  skill_moves: 1 | 2 | 3 | 4 | 5;
  work_rate_attack: WorkRate;
  work_rate_defense: WorkRate;

  stats: PlayerStats;
  detailed_stats: DetailedStats;
  gk_stats?: GKStats;

  performance: {
    matches: number;
    goals: number;
    assists: number;
    clean_sheets: number;
    yellow_cards: number;
    red_cards: number;
    average_rating: number;
  };

  market: {
    price: number;
    price_change: number;
    trend: 'up' | 'down' | 'stable';
    supply: number;
    demand: number;
  };

  meta: {
    release_type: string;
    card_color: string;
    event: string;
    is_tradeable: boolean;
  };
}

export interface OwnedPlayer extends Player {
  ownedId: string; // Unique ID for the specific instance owned
  acquiredAt: number;
  isFirstOwner: boolean;
}
