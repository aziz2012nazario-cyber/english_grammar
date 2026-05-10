import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { OwnedPlayer, Player } from '../types';
import playersData from '../data/players.json';

const ALL_PLAYERS = playersData as unknown as Player[];

interface AppState {
  coins: number;
  fcPoints: number;
  completedQuizLevels: string[];
  collection: OwnedPlayer[];
  squad: {
    formation: string;
    players: Record<string, OwnedPlayer | null>;
  };
  addCoins: (amount: number) => void;
  spendCoins: (amount: number) => boolean;
  addFcPoints: (amount: number) => void;
  spendFcPoints: (amount: number) => boolean;
  completeQuizLevel: (levelId: string) => void;
  addPlayerToCollection: (player: Player) => void;
  removePlayerFromCollection: (ownedId: string) => void;
  assignToSquad: (position: string, ownedId: string | null) => void;
  sellPlayer: (ownedId: string, price: number) => void;
  sellAllPlayers: () => void;
  resetGame: () => void;
}

const generateOwnedId = () => Math.random().toString(36).substr(2, 9);

const initialSquad = {
  formation: '4-3-3',
  players: {
    LW: null, ST: null, RW: null,
    CM1: null, CM2: null, CM3: null,
    LB: null, CB1: null, CB2: null, RB: null,
    GK: null
  } as Record<string, OwnedPlayer | null>
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      coins: 55000,
      fcPoints: 3,
      completedQuizLevels: [],
      collection: [],
      squad: { ...initialSquad },

      addCoins: (amount) => set((state) => ({ coins: state.coins + amount })),

      spendCoins: (amount) => {
        const { coins } = get();
        if (coins >= amount) {
          set({ coins: coins - amount });
          return true;
        }
        return false;
      },

      addFcPoints: (amount) => set((state) => ({ fcPoints: state.fcPoints + amount })),

      spendFcPoints: (amount) => {
        const { fcPoints } = get();
        if (fcPoints >= amount) {
          set({ fcPoints: fcPoints - amount });
          return true;
        }
        return false;
      },

      completeQuizLevel: (levelId) => set((state) => {
        if (state.completedQuizLevels.includes(levelId)) return state;
        return { completedQuizLevels: [...state.completedQuizLevels, levelId] };
      }),

      addPlayerToCollection: (player) => set((state) => {
        const newPlayer: OwnedPlayer = {
          ...player,
          ownedId: generateOwnedId(),
          acquiredAt: Date.now(),
          isFirstOwner: true
        };
        return { collection: [...state.collection, newPlayer] };
      }),

      removePlayerFromCollection: (ownedId) => set((state) => ({
        collection: state.collection.filter(p => p.ownedId !== ownedId)
      })),

      assignToSquad: (position, ownedId) => set((state) => {
        const player = ownedId ? state.collection.find(p => p.ownedId === ownedId) || null : null;
        return {
          squad: {
            ...state.squad,
            players: { ...state.squad.players, [position]: player }
          }
        };
      }),

      sellPlayer: (ownedId, price) => {
        get().removePlayerFromCollection(ownedId);
        get().addCoins(price);
      },

      sellAllPlayers: () => {
        const { collection, addCoins } = get();
        if (collection.length === 0) return;
        
        const totalValue = collection.reduce((sum, p) => sum + (p.market?.price || 0), 0);
        addCoins(totalValue);
        set({ 
          collection: [],
          squad: { ...initialSquad } // Also clear squad as players are sold
        });
      },

      resetGame: () => set({
        coins: 55000,
        fcPoints: 3,
        completedQuizLevels: [],
        collection: [],
        squad: {
          formation: '4-3-3',
          players: {
            LW: null, ST: null, RW: null,
            CM1: null, CM2: null, CM3: null,
            LB: null, CB1: null, CB2: null, RB: null,
            GK: null
          }
        }
      })
    }),
    {
      name: 'fc-mobile-save', // localStorage key
    }
  )
);

export const getAllPlayers = () => ALL_PLAYERS;
export const getPlayerById = (id: string) => ALL_PLAYERS.find(p => p.id === id);
