# 🧙‍♂️ Potion Master

A fast-paced ingredient catching and potion brewing game built with React and TypeScript.

[![Live Demo](https://img.shields.io/badge/demo-live-success)](https://xapqrt.github.io/2po/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## 📖 Overview

Potion Master is an interactive browser game where players catch falling ingredients and brew magical potions. The game features progressive difficulty scaling, combo multipliers, power-ups, and a comprehensive unlock system.

### Key Features

- **Dynamic Ingredient Catching** - Click falling ingredients with progressively increasing difficulty
- **Potion Brewing System** - Combine ingredients to create potions using various recipes
- **Progressive Difficulty** - Game complexity increases based on player progress
- **Combo Multiplier System** - Earn up to 4x multipliers with high catch streaks
- **Frenzy Mode** - Activated at 15+ streak for intense gameplay
- **Power-Up System** - Unlock special abilities and bonuses
- **Magic Burst Mechanic** - Spend magic power for instant ingredient bonuses
- **Unlock Progression** - 5 unique unlocks that enhance gameplay
- **Local Leaderboard** - Track and compete with your best scores
- **Daily Quest System** - Complete challenges for rewards
- **Comprehensive Stats** - Track session time, catches, and streaks

##  Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/xapqrt/2po.git
cd 2po/potionmaster

# Install dependencies
npm install

# Start development server
npm run dev
```

The game will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

### Deploying to GitHub Pages

```bash
npm run deploy
```

## 🎮How to Play

1. **Enter Your Wizard Name** - Type your name and press Enter to begin
2. **Catch Ingredients** - Click on falling ingredient emojis to collect them
3. **Brew Potions** - Select a recipe and click "Brew" to create potions
4. **Build Streaks** - Catch consecutively to increase your combo multiplier
5. **Unlock Features** - Progress through the game to unlock new abilities
6. **Drink Potions** - Consume brewed potions for random bonuses

##  Game Mechanics

### Combo System
- 2x multiplier at 5 streak
- 2.5x multiplier at 10 streak  
- 3x multiplier at 15 streak
- 4x multiplier at 20+ streak

### Difficulty Scaling
- Difficulty level increases every 10 ingredients caught
- Ingredient fall speed and spawn rate adjust dynamically
- Unpredictable timing keeps gameplay challenging

### Unlock System
| Unlock | Requirement | Benefit |
|--------|-------------|---------|
| Quick Hands | 5 potions | Ingredients fall faster |
| Lucky Stars | 10 potions | Increased rare ingredient drops |
| Double Vision | 20 potions | Catch 2 ingredients at once |
| Magic Aura | 30 potions | 25% brewing cost reduction |
| Master Brewer | 50 potions | Unlock legendary recipes |

### Power-Ups
- **Ingredient Frenzy** - Earned every 25 potions (lasts 15 seconds)
- **Magic Burst** - Costs 50% magic power, grants +10 of each ingredient
- **Potion Bonuses** - Random effects: ingredient boost, magic power, frenzy, or streak boost

## Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: CSS3 (custom animations and gradients)
- **State Management**: React Hooks
- **Persistence**: LocalStorage API

##  Project Structure

```
potionmaster/
├── src/
│   ├── App.tsx                 # Main application logic and state
│   ├── App.css                 # Global styles and animations
│   ├── WizardSetup.tsx         # Wizard name input component
│   ├── PotionBrewing.tsx       # Brewing interface and recipes
│   ├── IngredientCatcher.tsx   # Falling ingredient game mechanic
│   ├── Toast.tsx               # Notification system
│   ├── Stats.tsx               # Statistics display
│   ├── Achievements.tsx        # Achievement tracking
│   ├── Spellbook.tsx           # Recipe reference
│   ├── UpgradeShop.tsx         # Upgrade system
│   ├── main.tsx                # Application entry point
│   └── index.css               # Base styles
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Gameplay Tips

- Maintain your catch streak for maximum combo multipliers
- Monitor difficulty progression to anticipate speed increases
- Activate Frenzy Mode strategically for mass ingredient collection
- Save Magic Burst for critical ingredient shortages
- Complete daily quests for bonus rewards
- Experiment with different brewing strategies

##  Configuration

### GitHub Pages Deployment

The project is pre-configured for GitHub Pages deployment. Update the base path in `vite.config.ts` if your repository name differs:

```typescript
export default defineConfig({
  base: '/your-repo-name/',
})
```


## 🙏 Acknowledgments

spotify played a mjor role ngl

---

**Enjoy brewing potions and catching ingredients!** �✨
