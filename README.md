# Soccer Tactical Board

A modern web application for soccer coaches to create and visualize tactical formations and movements. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Interactive Soccer Field**: Realistic soccer field with proper markings and dimensions
- **22 Player Management**: Full 11v11 setup with distinct team colors (Blue vs Red)
- **Player Customization**: Each player shows number and position (GK, DF, CM, ST, etc.)
- **Drag & Drop Interface**: Intuitive movement of players and ball around the field
- **Recording Capability**: Record tactical movements for up to 15 seconds
- **GIF Export**: Export recorded sequences as animated GIFs for analysis and sharing
- **Responsive Design**: Works on desktop and tablet devices

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd football-taktik
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Usage

1. **Move Players**: Click and drag any player circle to reposition them on the field
2. **Move Ball**: Click and drag the white ball to position it anywhere on the field
3. **Start Recording**: Click "Start Recording" to begin capturing movements
4. **Create Tactics**: Move players and ball while recording to create tactical sequences
5. **Stop Recording**: Recording automatically stops after 15 seconds or click "Stop Recording"
6. **Export**: Click "Export GIF" to download your tactical sequence as an animated GIF
7. **Reset**: Click "Reset Formation" to return players to default 4-4-2 formation

## Technical Details

### Built With

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety and better development experience
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations for player movements
- **@use-gesture/react** - Touch and mouse gesture handling
- **html2canvas** - Screenshot capture for GIF generation
- **gif.js** - Client-side GIF creation

### Project Structure

```
src/
├── app/                    # Next.js App Router pages
├── components/            # React components
│   ├── SoccerField.tsx   # Soccer field with markings
│   ├── PlayerComponent.tsx # Individual player circles
│   ├── BallComponent.tsx  # Soccer ball component
│   └── TacticalBoard.tsx  # Main application component
├── types/                 # TypeScript type definitions
├── utils/                 # Utility functions
│   ├── formations.ts     # Default formation setups
│   └── recording.ts      # Recording and export logic
└── styles/               # Global styles
```

### Key Features Implementation

- **Drag & Drop**: Implemented using `@use-gesture/react` with boundary constraints
- **Recording**: Captures frame-by-frame positions at 10 FPS for 15 seconds max
- **GIF Export**: Uses `html2canvas` to capture field state and `gif.js` to create animated GIFs
- **Responsive Field**: SVG-based soccer field that scales properly on different screen sizes

## Deployment

This project is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically with zero configuration

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Future Enhancements

- Multiple formation presets (4-3-3, 3-5-2, etc.)
- Save/load tactical sequences
- Video export in addition to GIF
- Team customization (colors, names)
- Tactical annotation tools
- Multi-phase sequence planning