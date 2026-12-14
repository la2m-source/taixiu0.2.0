# Tai Xiu Dice Game 🎲

A standalone Vietnamese dice game (Tai Xiu/Sic Bo) built with React, TypeScript, and Tailwind CSS.

## Features

- 🎲 **Three dice rolling** with realistic animation
- 💰 **Balance system** starting at 1,000
- 🎯 **Multiple betting options:**
  - Gà (Small): Total 4-10 (not triples)
  - Heo (Big): Total 11-17 (not triples)
  - Triple: Three dice showing same number (30:1)
  - Specific number: Bet on a single total (3-18, 6:1)
- 💳 **Deposit system** with wallet balance
- 📜 **Bet history** tracking last 10 rounds
- 🎨 **Beautiful dark theme** with Valorant-inspired colors
- 📱 **Responsive design** for all screen sizes

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd taixiu-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:3000
```

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## How to Play

1. **Choose your bet type:**
   - Gà (Small): Bet on total 4-10
   - Heo (Big): Bet on total 11-17
   - Triple: Bet on three matching dice
   - Specific: Bet on a specific total (3-18)

2. **Set your wager amount:**
   - Click the bet type button
   - Use +/- buttons to adjust amount
   - Click "Full" to bet entire balance

3. **Roll the dice:**
   - Click the big "BẮN XÍCH ĐIỀU" button
   - Watch the 2-second animation
   - See if you won!

4. **Deposit more:**
   - Type amount in deposit field
   - Click `+` button to add to balance

5. **View history:**
   - Bet history shows last 10 rounds
   - Shows bet type, result, winnings, and time

## Game Rules

### Winning Conditions

| Bet Type | Winning Condition | Payout |
|----------|-------------------|--------|
| Gà (Small) | Total 4-10, NOT triple | 1:1 |
| Heo (Big) | Total 11-17, NOT triple | 1:1 |
| Triple | All three dice same | 30:1 |
| Specific | Exact total (3-18) | 6:1 |

⚠️ **Important:** If three dice are the same, only Triple pays out - Gà/Heo do NOT win.

### Deposit Deficit

If your balance drops to 0, the game ends. Deposit more to continue playing (optional feature - you can exit and return next time for FREE if balance is 0).

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool and dev server
- **Lucide React** - Icons

## Project Structure

```
taixiu-app/
├── src/
│   ├── App.tsx          # Main game component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── tailwind.config.js   # Tailwind configuration
├── vite.config.ts       # Vite configuration
└── tsconfig.json        # TypeScript configuration
```

## License

Free to use and modify.

## Vietnamese Terms

- **Tai Xiu (Tỷ Xỉu)**: The game name
- **Gà (Small)**: Total 4-10
- **Heo (Big)**: Total 11-17
- **Ba số giống nhau (Triple)**: Three matching dice
- **Cược (Bet)**: Wager amount

Enjoy the game! 🎰🎮
