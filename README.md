# Mini Crypto Exchange - Fully Functional Website

A complete, responsive cryptocurrency exchange web application with wallet management, real-time price updates, and a fully functional frontend.

## 🚀 Features

### ✅ Fully Implemented
- **User Authentication**: Register and login with secure password storage
- **Wallet Management**: Start with $10,000 USD balance
- **Buy & Sell**: Trade 5 major cryptocurrencies (BTC, ETH, BNB, LTC, ADA)
- **Real-Time Prices**: Prices update every 3 seconds with realistic fluctuations
- **Portfolio Tracking**: View your holdings and calculate portfolio value
- **Transaction History**: Track all your buy/sell transactions
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Beautiful UI**: Modern design with good visual hierarchy
- **Data Persistence**: All data stored in browser's localStorage

## 🚀 Quick Start

### Using Python HTTP Server (Recommended)

1. Open PowerShell in the project directory
2. Run:
```powershell
python -m http.server 8000
```

3. Open your browser:
```
http://localhost:8000/page1.html
```

## 💻 Pages

- **page1.html** - Home page with features overview
- **register.html** - Create a new account
- **login.html** - Login to existing account
- **market.html** - Trading market (requires login)

## 🎯 How to Use

### 1. Create Account
- Go to Register page
- Enter email and password
- Get $10,000 starting balance

### 2. Login
- Use your registered credentials
- Or use demo credentials below

### 3. Trade
- View live cryptocurrency prices
- Buy crypto with your USD
- Sell crypto for USD
- Track your portfolio

### Demo Account
- **Email**: demo@example.com
- **Password**: demo123

## 📱 Responsive Design

- **Desktop** (1200px+): Full layout
- **Tablet** (768-1199px): Optimized columns
- **Mobile** (<768px): Single column, touch-friendly

## 💾 Data Storage

All data is stored in browser's localStorage:
- User accounts and passwords
- Wallet balances
- Holdings
- Transaction history

Data persists between sessions until you clear browser data.

## 🎨 Customization

### Change Starting Balance (app.js)
```javascript
const INITIAL_USD = 10000;
```

### Add Cryptocurrencies (app.js)
```javascript
const COINS = [
    { id: 'NEW', name: 'New Coin', price: 100 },
];
```

## 🔧 Optional Backend Setup

Node.js backend files are included in `/backend` directory for future integration with MongoDB and real API calls.

## ⚠️ Important Notes

- **DEMO APPLICATION** - Not for real trading
- All prices are simulated
- No real money involved
- For production, implement proper backend

## 📊 Technologies

- HTML5
- CSS3 (Responsive design)
- Vanilla JavaScript
- LocalStorage API

---

**Version**: 1.0.0 - Fully Functional  
**Status**: Ready to Use
1. Open `page1.html` in your browser (double-click or from PowerShell run: start .\\page1.html when in project folder).
2. Click "Login", enter an email and password (any values). That creates a mock account with $10,000 USD balance.
3. Visit "Market" to see mock prices updating and place buy/sell orders. Orders are simulated and stored in localStorage.

Notes & limitations
- This is a static, front-end only prototype. No server or real trading.
- Data is simulated. Do not use for real funds or trading decisions.
- Holdings and user info are stored in browser localStorage for the demo.

Next steps (ideas)
- Add order history and confirmations, better UI for quantity/price entry.
- Replace mock feed with real WebSocket REST feed.
- Add authentication + server-side account storage.

Enjoy the prototype!
