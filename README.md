# Sudoku Game

A fully functional, interactive Sudoku game inspired by sudoku.com with a beautiful UI and print capability.

## Features

### 🎮 Game Play
- **Interactive 9×9 Sudoku Grid**: Click cells and enter numbers 1-9
- **Three Difficulty Levels**: Easy, Medium, and Hard
- **Smart Validation**: Automatically checks if numbers are correct
- **Mistake Tracking**: Limited to 3 mistakes per game
- **Timer**: Track how long it takes to solve the puzzle

### 🎯 Game Controls
- **New Game**: Start a fresh puzzle at current difficulty
- **Hint**: Get a random correct number placed on the board
- **Check**: Verify your current progress and highlight errors
- **Solve**: Reveal the complete solution
- **Print**: Print the puzzle to solve on paper

### ⌨️ Input Methods
- **Mouse**: Click cells and use the on-screen number pad
- **Keyboard**: 
  - Press 1-9 to enter numbers
  - Press Backspace, Delete, or 0 to erase

### 🎨 Visual Features
- Color-coded cells:
  - Gray background: Pre-filled numbers (cannot be changed)
  - Purple numbers: Your entered numbers
  - Blue highlight: Selected cell
  - Red flash: Incorrect number
  - Green highlight: Hint numbers
- Responsive design for mobile and desktop
- Beautiful gradient background
- Smooth animations and transitions

### 🖨️ Print Functionality
- Click the "Print" button to print the current puzzle
- Includes difficulty level and date
- Clean, printer-friendly layout
- Perfect for solving away from the screen

## How to Play

1. **Select a Difficulty**: Choose Easy, Medium, or Hard
2. **Click a Cell**: Select an empty cell on the board
3. **Enter a Number**: Use the number pad or keyboard to enter 1-9
4. **Fill the Grid**: Complete the puzzle so that:
   - Each row contains digits 1-9
   - Each column contains digits 1-9
   - Each 3×3 box contains digits 1-9
5. **Win**: Complete the puzzle correctly to see your completion time!

## Files

- `index.html` - Main HTML structure
- `styles.css` - Complete styling and responsive design
- `script.js` - Full game logic and interactivity

## Technical Features

- Pure vanilla JavaScript (no dependencies)
- Sudoku puzzle generation algorithm using backtracking
- Automatic puzzle validation
- Multiple difficulty levels with varying numbers of pre-filled cells
- Print-optimized CSS media queries
- Responsive grid layout
- Victory detection and celebration modal

## Getting Started

Simply open `index.html` in any modern web browser. No installation or setup required!

```bash
open index.html
```

## Browser Support

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Enjoy Playing! 🎉

Challenge yourself with endless Sudoku puzzles at three difficulty levels. Good luck!
