import { create } from 'zustand';
import type { RoomPlayer, Room } from '@/types/database';
import type { GameMode } from '@/types/game';

interface RoomState {
    room: Room | null;
    players: RoomPlayer[];
    isHost: boolean;
    isReady: boolean;

    setRoom: (room: Room) => void;
    setPlayers: (players: RoomPlayer[]) => void;
    addPlayer: (player: RoomPlayer) => void;
    removePlayer: (userId: string) => void;
    updatePlayerReady: (userId: string, isReady: boolean) => void;
    setIsHost: (isHost: boolean) => void;
    setIsReady: (isReady: boolean) => void;
    reset: () => void;
}

export const useRoomStore = create<RoomState>((set, get) => ({
    room: null,
    players: [],
    isHost: false,
    isReady: false,

    setRoom: (room) => set({ room }),

    setPlayers: (players) => set({ players }),

    addPlayer: (player) =>
        set((state) => ({
            players: state.players.some((p) => p.user_id === player.user_id)
                ? state.players
                : [...state.players, player],
        })),

    removePlayer: (userId) =>
        set((state) => ({
            players: state.players.filter((p) => p.user_id !== userId),
        })),

    updatePlayerReady: (userId, isReady) =>
        set((state) => ({
            players: state.players.map((p) =>
                p.user_id === userId ? { ...p, is_ready: isReady } : p
            ),
        })),

    setIsHost: (isHost) => set({ isHost }),

    setIsReady: (isReady) => set({ isReady }),

    reset: () =>
        set({
            room: null,
            players: [],
            isHost: false,
            isReady: false,
        }),
}));
