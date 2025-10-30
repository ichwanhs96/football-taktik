import { RecordingFrame, Player, Ball } from '@/types';

// Helper function to draw the soccer field on a canvas
function drawSoccerField(ctx: CanvasRenderingContext2D, width: number, height: number) {
  // Background
  ctx.fillStyle = '#4ade80'; // field-green
  ctx.fillRect(0, 0, width, height);

  // Grid pattern
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1;
  for (let x = 0; x < width; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Border
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.strokeRect(0, 0, width, height);

  // Center circle
  ctx.beginPath();
  ctx.arc(width / 2, height / 2, 60, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Center line
  ctx.beginPath();
  ctx.moveTo(width / 2, 0);
  ctx.lineTo(width / 2, height);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Left penalty area
  ctx.strokeRect(0, height / 2 - 132, 132, 264);

  // Left goal area
  ctx.strokeRect(0, height / 2 - 66, 44, 132);

  // Right penalty area
  ctx.strokeRect(width - 132, height / 2 - 132, 132, 264);

  // Right goal area
  ctx.strokeRect(width - 44, height / 2 - 66, 44, 132);

  // Goals
  ctx.fillStyle = '#d1d5db'; // gray-300
  ctx.fillRect(-8, height / 2 - 40, 8, 80);
  ctx.fillRect(width, height / 2 - 40, 8, 80);
}

// Helper function to draw a player on the canvas
function drawPlayer(ctx: CanvasRenderingContext2D, player: Player) {
  const x = player.coordinates.x;
  const y = player.coordinates.y;
  const radius = 20;

  // Player circle
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = player.team === 'A' ? '#3b82f6' : '#ef4444'; // team-a blue or team-b red
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Player number and position
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(player.number.toString(), x, y - 3);
  ctx.font = '8px sans-serif';
  ctx.fillText(player.position, x, y + 8);
}

// Helper function to draw the ball on the canvas
function drawBall(ctx: CanvasRenderingContext2D, ball: Ball) {
  const x = ball.coordinates.x;
  const y = ball.coordinates.y;
  const radius = 10;

  // Ball with gradient
  const gradient = ctx.createRadialGradient(x - 3, y - 3, 0, x, y, radius);
  gradient.addColorStop(0, '#ffffff');
  gradient.addColorStop(0.5, '#f0f0f0');
  gradient.addColorStop(1, '#d0d0d0');

  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = gradient;
  ctx.fill();
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2;
  ctx.stroke();
}

export class RecordingManager {
  private frames: RecordingFrame[] = [];
  private isRecording = false;
  private startTime = 0;
  private recordingInterval: NodeJS.Timeout | null = null;
  private readonly MAX_DURATION = 15000; // 15 seconds
  private readonly FRAME_RATE = 30; // 30 FPS for smoother recording
  private getStateCallback: (() => { players: Player[]; ball: Ball }) | null = null;

  startRecording(getState: () => { players: Player[]; ball: Ball }) {
    this.frames = [];
    this.isRecording = true;
    this.startTime = Date.now();
    this.getStateCallback = getState;

    // Capture initial frame
    this.captureFrame();

    // Start capturing frames at regular intervals
    this.recordingInterval = setInterval(() => {
      if (Date.now() - this.startTime >= this.MAX_DURATION) {
        this.stopRecording();
        return;
      }
      this.captureFrame();
    }, 1000 / this.FRAME_RATE);
  }

  stopRecording() {
    this.isRecording = false;
    if (this.recordingInterval) {
      clearInterval(this.recordingInterval);
      this.recordingInterval = null;
    }
    this.getStateCallback = null;
  }

  private captureFrame() {
    if (!this.isRecording || !this.getStateCallback) return;

    const { players, ball } = this.getStateCallback();
    const timestamp = Date.now() - this.startTime;
    this.frames.push({
      timestamp,
      players: JSON.parse(JSON.stringify(players)), // Deep copy
      ball: JSON.parse(JSON.stringify(ball)), // Deep copy
    });
  }

  getIsRecording() {
    return this.isRecording;
  }

  getFrames() {
    return this.frames;
  }

  async exportAsGif(): Promise<Blob | null> {
    if (this.frames.length === 0) return null;

    try {
      // Dynamic import for gif.js
      const GIF = (await import('gif.js')).default;

      const gif = new GIF({
        workers: 2,
        quality: 10,
        width: 800,
        height: 520,
        repeat: 0, // Loop forever
        workerScript: '/gif.worker.js',
      });

      // Create an off-screen canvas for rendering frames
      const canvas = document.createElement('canvas');
      canvas.width = 800;
      canvas.height = 520;
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        throw new Error('Failed to get canvas context');
      }

      // Render each frame to the canvas and add to GIF
      for (let i = 0; i < this.frames.length; i++) {
        const frame = this.frames[i];

        // Clear canvas
        ctx.clearRect(0, 0, 800, 520);

        // Draw the soccer field
        drawSoccerField(ctx, 800, 520);

        // Draw all players
        frame.players.forEach(player => {
          drawPlayer(ctx, player);
        });

        // Draw the ball
        drawBall(ctx, frame.ball);

        // Add frame to GIF
        gif.addFrame(canvas, { delay: 33 }); // ~30 FPS playback (1000ms / 30 ≈ 33ms)
      }

      return new Promise((resolve) => {
        gif.on('finished', (blob: Blob) => {
          resolve(blob);
        });
        gif.render();
      });
    } catch (error) {
      console.error('Error creating GIF:', error);
      return null;
    }
  }

  async exportAsVideo(): Promise<Blob | null> {
    // For now, we'll use the GIF export as a fallback
    // In a production app, you might want to use MediaRecorder API or a proper video library
    return this.exportAsGif();
  }
}