# 📱 Stock Mirror App - UI Preview

## App Screens Overview

### 🏠 Watchlist Screen (Main Screen)

```
┌─────────────────────────────────────┐
│ 6:30                    🛒  ⌄       │ ← Top Bar
├─────────────────────────────────────┤
│ NIFTY 50    SENSEX    NIFTY BANK   │ ← Index Ticker
│ 19,674.25   65,721.50  44,523.15   │   (Scrollable)
│ +94.35      +312.45    -123.45     │
├─────────────────────────────────────┤
│ Watchlist 1  Watchlist 2  Watch... │ ← Watchlist Tabs
├─────────────────────────────────────┤   (Scrollable)
│ 🔍 Search & add          6/100  ⚙️  │ ← Search Bar
├─────────────────────────────────────┤
│ HDFCBANK              987.65        │
│ BSE                   -10.45 (-1.04%)│ ← Stock Item
├─────────────────────────────────────┤   (Red for loss)
│ INFY                  1,482.30      │
│ NSE                   -11.50 (-0.76%)│
├─────────────────────────────────────┤
│ TCS                   3,057.80      │
│ BSE                   +22.25 (+0.73%)│ ← Stock Item
├─────────────────────────────────────┤   (Green for gain)
│ ONGC                  255.37        │
│ NSE                   +0.84 (+0.33%) │
├─────────────────────────────────────┤
│ HINDUNILVR            2,466.65      │
│ BSE                   -2.95 (-0.11%) │
├─────────────────────────────────────┤
│ GOLDBEES              100.02        │
│ NSE                   +0.34 (+0.34%) │
├─────────────────────────────────────┤
│                                     │
│     (Scrollable list continues...)  │
│                                     │
└─────────────────────────────────────┘
┌─────────────────────────────────────┐
│ 📑    📄    💼    ✏️    👤         │ ← Bottom Navigation
│Watch Orders Portfolio Bids ZCE799  │
└─────────────────────────────────────┘
```

### 📄 Orders Screen

```
┌─────────────────────────────────────┐
│            Orders                   │
├─────────────────────────────────────┤
│                                     │
│                                     │
│          No orders                  │
│   You haven't placed any           │
│        orders yet                   │
│                                     │
│                                     │
└─────────────────────────────────────┘
┌─────────────────────────────────────┐
│ 📑    📄    💼    ✏️    👤         │
│Watch Orders Portfolio Bids ZCE799  │
└─────────────────────────────────────┘
```

### 💼 Portfolio Screen

```
┌─────────────────────────────────────┐
│           Portfolio                 │
├─────────────────────────────────────┤
│                                     │
│                                     │
│         No holdings                 │
│      Your portfolio is              │
│           empty                     │
│                                     │
│                                     │
└─────────────────────────────────────┘
┌─────────────────────────────────────┐
│ 📑    📄    💼    ✏️    👤         │
│Watch Orders Portfolio Bids ZCE799  │
└─────────────────────────────────────┘
```

### ✏️ Bids Screen

```
┌─────────────────────────────────────┐
│             Bids                    │
├─────────────────────────────────────┤
│                                     │
│                                     │
│           No bids                   │
│   You haven't placed any            │
│         bids yet                    │
│                                     │
│                                     │
└─────────────────────────────────────┘
┌─────────────────────────────────────┐
│ 📑    📄    💼    ✏️    👤         │
│Watch Orders Portfolio Bids ZCE799  │
└─────────────────────────────────────┘
```

### 👤 ZCE799 Screen

```
┌─────────────────────────────────────┐
│            ZCE799                   │
├─────────────────────────────────────┤
│                                     │
│                                     │
│           ZCE799                    │
│      This section is                │
│    under development                │
│                                     │
│                                     │
└─────────────────────────────────────┘
┌─────────────────────────────────────┐
│ 📑    📄    💼    ✏️    👤         │
│Watch Orders Portfolio Bids ZCE799  │
└─────────────────────────────────────┘
```

## 🎨 Color Scheme

### Primary Colors
- **Blue** (#3b82f6) - Active tabs, links
- **Green** (#10b981) - Positive changes, gains
- **Red** (#ef4444) - Negative changes, losses

### Text Colors
- **Black** (#000000) - Primary text
- **Gray** (#6b7280) - Secondary text, icons

### Background Colors
- **White** (#ffffff) - Main background
- **Light Gray** (#f3f4f6) - Search box, secondary backgrounds
- **Border Gray** (#e5e7eb) - Borders, dividers

## 📊 Data Display Format

### Stock Item:
```
Symbol         Price
Exchange       Change (%)
```

Example:
```
HDFCBANK       987.65
BSE            -10.45 (-1.04%)
```

### Index Ticker:
```
Name
Value
Change
```

Example:
```
NIFTY 50
19,674.25
+94.35
```

## 🔄 Interactive Elements

1. **Bottom Navigation Tabs**
   - Tap to switch between screens
   - Active tab highlighted in blue
   - Icons change color on selection

2. **Watchlist Tabs**
   - Horizontal scroll
   - Tap to switch watchlist
   - Active tab shows blue underline

3. **Search Bar**
   - Tap to focus
   - Shows "6/100" stock count
   - Filter icon on right

4. **Stock List**
   - Vertical scroll
   - Each item tappable (ready for detail view)

## 📱 Responsive Features

- Scrollable watchlist tabs (7 tabs)
- Scrollable index ticker (3+ indices)
- Scrollable stock list (unlimited)
- Safe area insets for notched devices
- Proper keyboard handling for search

## ✨ Visual Hierarchy

1. **Top Bar** - Time and utility icons
2. **Index Ticker** - Market overview
3. **Watchlist Tabs** - Navigation within watchlist
4. **Search** - Quick access to add stocks
5. **Stock List** - Main content area
6. **Bottom Navigation** - App navigation

## 🎯 User Flow

```
App Launch
    ↓
Watchlist Screen (Default)
    ↓
    ├─→ Tap Orders Tab → Orders Screen
    ├─→ Tap Portfolio Tab → Portfolio Screen
    ├─→ Tap Bids Tab → Bids Screen
    └─→ Tap ZCE799 Tab → ZCE799 Screen
        ↓
    Tap Watchlist Tab → Back to Watchlist
```

## 📐 Layout Specifications

- **Screen Width**: Adaptive (full screen)
- **Top Bar Height**: ~44px
- **Index Ticker**: ~60px
- **Tab Bar**: ~40px
- **Search Bar**: ~56px
- **Stock Item**: ~56px each
- **Bottom Nav**: ~60px

## 🔤 Typography

- **Stock Symbol**: 16px, Medium (500)
- **Exchange**: 12px, Regular
- **Price**: 16px, Medium (500)
- **Change**: 12px, Regular
- **Tab Labels**: 14px, Medium when active
- **Index Names**: 11px, Regular
- **Index Values**: 14px, Semibold (600)

## 🎭 States

### Active State
- Blue color (#3b82f6)
- Blue underline for tabs
- Bold/medium font weight

### Inactive State
- Gray color (#6b7280)
- Regular font weight

### Positive State (Gains)
- Green color (#10b981)

### Negative State (Losses)
- Red color (#ef4444)

## 📲 Touch Targets

All interactive elements have minimum 44x44 touch targets:
- Bottom navigation tabs
- Watchlist tabs
- Stock items
- Search bar
- Icons

---

**The app looks and feels exactly like the web version, optimized for mobile!** 📱✨
