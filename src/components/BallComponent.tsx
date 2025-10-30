'use client';

import { Ball } from '@/types';
import { useGesture } from '@use-gesture/react';
import { motion, useMotionValue } from 'framer-motion';
import { useRef, useEffect } from 'react';

interface BallComponentProps {
  ball: Ball;
  onMove: (x: number, y: number) => void;
  fieldBounds: { width: number; height: number };
}

export default function BallComponent({ ball, onMove, fieldBounds }: BallComponentProps) {
  const x = useMotionValue(ball.coordinates.x);
  const y = useMotionValue(ball.coordinates.y);
  const ref = useRef<HTMLDivElement>(null);

  // Update motion values when ball coordinates change (for GIF export frame replay)
  useEffect(() => {
    x.set(ball.coordinates.x);
    y.set(ball.coordinates.y);
  }, [ball.coordinates.x, ball.coordinates.y, x, y]);

  const bind = useGesture(
    {
      onDrag: ({ offset: [ox, oy], event }) => {
        if (event) event.preventDefault();

        const ballSize = 20;
        const newX = Math.max(ballSize / 2, Math.min(fieldBounds.width - ballSize / 2, ox));
        const newY = Math.max(ballSize / 2, Math.min(fieldBounds.height - ballSize / 2, oy));

        x.set(newX);
        y.set(newY);
        onMove(newX, newY);
      },
    },
    {
      drag: {
        from: () => [x.get(), y.get()],
      },
    }
  );

  return (
    <motion.div
      ref={ref}
      className="absolute w-5 h-5 bg-white rounded-full border-2 border-black cursor-move select-none shadow-lg"
      style={{
        x,
        y,
        transform: 'translate(-50%, -50%)',
        background: 'radial-gradient(circle at 30% 30%, #ffffff, #f0f0f0, #d0d0d0)',
      }}
      initial={{ x: ball.coordinates.x, y: ball.coordinates.y }}
      {...(bind() as any)}
    >
      <div className="w-full h-full rounded-full relative overflow-hidden">
        <div className="absolute top-1 left-1 w-1 h-1 bg-gray-400 rounded-full opacity-50" />
        <div className="absolute bottom-0.5 right-0.5 w-0.5 h-0.5 bg-gray-600 rounded-full opacity-30" />
      </div>
    </motion.div>
  );
}