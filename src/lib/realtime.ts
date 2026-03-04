import { createClient } from '@/lib/supabase/client';
import type { RealtimeChannel } from '@supabase/supabase-js';

export type RoomEvent =
    | { type: 'player_joined'; payload: { user_id: string; username: string } }
    | { type: 'player_left'; payload: { user_id: string } }
    | { type: 'player_ready'; payload: { user_id: string; is_ready: boolean } }
    | { type: 'match_starting'; payload: { match_id: string; countdown: number } }
    | { type: 'match_started'; payload: { match_id: string } };

/**
 * Subscribe to room events via Supabase Realtime
 */
export function subscribeToRoom(
    roomCode: string,
    onEvent: (event: RoomEvent) => void
): RealtimeChannel {
    const supabase = createClient();

    const channel = supabase
        .channel(`room:${roomCode}`)
        .on('broadcast', { event: 'room_event' }, ({ payload }) => {
            onEvent(payload as RoomEvent);
        })
        .subscribe();

    return channel;
}

/**
 * Broadcast an event to a room
 */
export async function broadcastToRoom(
    roomCode: string,
    event: RoomEvent
): Promise<void> {
    const supabase = createClient();

    const channel = supabase.channel(`room:${roomCode}`);

    await channel.send({
        type: 'broadcast',
        event: 'room_event',
        payload: event,
    });
}

/**
 * Subscribe to real-time changes on room_players table
 */
export function subscribeToRoomPlayers(
    roomId: string,
    onChange: () => void
): RealtimeChannel {
    const supabase = createClient();

    const channel = supabase
        .channel(`room_players:${roomId}`)
        .on(
            'postgres_changes',
            {
                event: '*',
                schema: 'public',
                table: 'room_players',
                filter: `room_id=eq.${roomId}`,
            },
            () => onChange()
        )
        .subscribe();

    return channel;
}

/**
 * Subscribe to room status changes
 */
export function subscribeToRoomStatus(
    roomId: string,
    onChange: (status: string) => void
): RealtimeChannel {
    const supabase = createClient();

    const channel = supabase
        .channel(`room_status:${roomId}`)
        .on(
            'postgres_changes',
            {
                event: 'UPDATE',
                schema: 'public',
                table: 'rooms',
                filter: `id=eq.${roomId}`,
            },
            (payload) => onChange(payload.new.status)
        )
        .subscribe();

    return channel;
}

/**
 * Unsubscribe from a channel
 */
export function unsubscribeChannel(channel: RealtimeChannel): void {
    const supabase = createClient();
    supabase.removeChannel(channel);
}
