'use client';

import { useParams } from 'next/navigation';
import { useLocalState } from '@/lib/local-state-provider';
import GameLobby from '@/components/game/GameLobby';
import GameBoard from '@/components/game/GameBoard';
import { Loader2 } from 'lucide-react';

export default function RoomPage() {
  const params = useParams();
  const roomId = params.roomId as string;
  const { getRoom } = useLocalState();

  const room = getRoom(roomId);

  if (!room) {
    return (
      <div className="flex h-screen flex-col items-center justify-center text-center">
        <h1 className="text-4xl font-bold">Room not found</h1>
        <p className="text-muted-foreground">The room you are looking for does not exist or has been deleted.</p>
      </div>
    );
  }

  return room.gameState === 'lobby' ? <GameLobby /> : <GameBoard />;
}
