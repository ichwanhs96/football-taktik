'use client';

import { Player } from '@/types';
import { useGesture } from '@use-gesture/react';
import { motion, useMotionValue } from 'framer-motion';
import { useRef, useEffect } from 'react';

interface PlayerComponentProps {
  player: Player;
  onMove: (id: string, x: number, y: number) => void;
  fieldBounds: { width: number; height: number };
}

export default function PlayerComponent({ player, onMove, fieldBounds }: PlayerComponentProps) {
  const x = useMotionValue(player.coordinates.x);
  const y = useMotionValue(player.coordinates.y);
  const ref = useRef<HTMLDivElement>(null);

  // Update motion values when player coordinates change (for GIF export frame replay)
  useEffect(() => {
    x.set(player.coordinates.x);
    y.set(player.coordinates.y);
  }, [player.coordinates.x, player.coordinates.y, x, y]);

  const bind = useGesture(
    {
      onDrag: ({ offset: [ox, oy], event }) => {
        if (event) event.preventDefault();

        const playerSize = 40;
        const newX = Math.max(playerSize / 2, Math.min(fieldBounds.width - playerSize / 2, ox));
        const newY = Math.max(playerSize / 2, Math.min(fieldBounds.height - playerSize / 2, oy));

        x.set(newX);
        y.set(newY);
        onMove(player.id, newX, newY);
      },
    },
    {
      drag: {
        from: () => [x.get(), y.get()],
      },
    }
  );

  const teamColor = player.team === 'A' ? 'bg-team-a' : 'bg-team-b';
  const textColor = 'text-white';

  return (
    <motion.div
      ref={ref}
      className={`absolute w-10 h-10 ${teamColor} rounded-full border-2 border-white cursor-move select-none flex items-center justify-center shadow-lg ${textColor} font-bold text-sm`}
      style={{
        x,
        y,
        transform: 'translate(-50%, -50%)',
      }}
      initial={{ x: player.coordinates.x, y: player.coordinates.y }}
      {...(bind() as any)}
    >
      <div className="flex flex-col items-center justify-center">
        <span className="text-xs leading-none">{player.number}</span>
        <span className="text-[8px] leading-none">{player.position}</span>
      </div>
    </motion.div>
  );
}