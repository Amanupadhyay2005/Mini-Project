# API & DEVELOPER GUIDE
## Mini Crypto Exchange v2.0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## JAVASCRIPT API REFERENCE

### Authentication Functions

#### login(email, password)
Authenticates user and creates session.
```javascript
login('user@example.com', 'password123');
```
- Validates credentials against stored users
- Saves session to localStorage
- Shows success/error toast
- Redirects to market on success

#### register(email, password, confirmPassword)
Creates new user account.
```javascript
register('user@example.com', 'pass123', 'pass123');
```
- Validates inputs
- Checks email doesn't exist
- Creates account with initial balance
- Stores user in localStorage

#### logout()
Clears user session.
```javascript
logout();
```
- Removes current user from localStorage
- Shows logout message
- Redirects to home page

#### getCurrentUser()
Gets current logged-in user.
```javascript
const user = getCurrentUser();
// Returns: { email: 'user@email.com', loginTime: 1234567890 }
// Returns: null if not logged in
```

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

### Utility Functions

#### fmt(number)
Formats number to currency format.
```javascript
fmt(1234.5678) // Returns: "1,234.57"
```

#### showToast(message, type)
Shows notification popup.
```javascript
showToast('Success!', 'success');
showToast('Error occurred', 'error');
showToast('Warning', 'warning');
```
Types: 'success', 'error', 'warning'

#### load(key, fallback)
Loads data from localStorage.
```javascript
const data = load('mcx_accounts', {});
```

#### save(key, value)
Saves data to localStorage.
```javascript
save('mcx_accounts', { /* data */ });
```

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

### Trading Functions

#### window.buyCoin(coinId, price)
Buys cryptocurrency.
```javascript
buyCoin('BTC', 56000);
```
- Prompts for quantity
- Validates balance
- Updates holdings
- Records transaction
- Shows confirmation

#### window.sellCoin(coinId, price)
Sells cryptocurrency.
```javascript
sellCoin('ETH', 3200);
```
- Checks holdings
- Prompts for quantity
- Updates balance
- Records transaction
- Shows confirmation

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## LOCALSTORAGE SCHEMA

### mcx_users
```javascript
{
  "email@example.com": {
    "password": "hashed_string",
    "createdAt": 1234567890000
  }
}
```

### mcx_accounts
```javascript
{
  "email@example.com": {
    "usd": 10000,
    "holdings": {
      "BTC": 0.5,
      "ETH": 2.0,
      "LTC": 10
    },
    "transactions": [
      {
        "type": "BUY",      // or "SELL"
        "coin": "BTC",
        "amount": 0.5,
        "price": 56000,
        "total": 28000,
        "timestamp": 1234567890000
      }
    ],
    "createdAt": 1234567890000
  }
}
```

### mcx_currentUser
```javascript
{
  "email": "email@example.com",
  "loginTime": 1234567890000
}
```

### mcx_coins
```javascript
[
  { id: 'BTC', name: 'Bitcoin', price: 56000 },
  { id: 'ETH', name: 'Ethereum', price: 3200 },
  // ...
]
```

### mcx_prices
```javascript
{
  "BTC": 56000,
  "ETH": 3200,
  "BNB": 650,
  // ...
}
```

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## PAGE INITIALIZATION

### Page Detection
```javascript
if (path.includes('login.html')) initLogin();
if (path.includes('register.html')) initRegister();
if (path.includes('market.html')) initMarket();
```

### Auto-Redirect
- Non-logged-in users accessing /market.html → redirected to /login.html
- Non-logged-in users accessing /dashboard.html → redirected to /login.html
- Non-logged-in users accessing /portfolio.html → redirected to /login.html

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## CONSTANTS

### Starting Balance
```javascript
const INITIAL_USD = 10000;
```

### Available Cryptocurrencies
```javascript
const COINS = [
  { id: 'BTC', name: 'Bitcoin', price: 56000 },
  { id: 'ETH', name: 'Ethereum', price: 3200 },
  { id: 'BNB', name: 'Binance Coin', price: 650 },
  { id: 'LTC', name: 'Litecoin', price: 150 },
  { id: 'ADA', name: 'Cardano', price: 1.2 }
];
```

### Update Intervals
- Market prices: 3000ms (3 seconds) + random 0-2000ms
- Dashboard: 5000ms (5 seconds)
- Portfolio: 5000ms (5 seconds)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## PRICE FLUCTUATION

Prices update with realistic fluctuation:
```javascript
const change = (Math.random() - 0.5) * 0.02; // ±1% max
const newPrice = Math.max(0.01, oldPrice * (1 + change));
```

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## VALIDATION RULES

### Email
- Must be valid email format
- Must not already exist
- Used as unique identifier

### Password
- Minimum 6 characters
- Stored in localStorage (not hashed in demo)
- Must match confirmation on register

### Trading
- Must have sufficient USD balance
- Must not sell more than holdings
- Quantities must be positive
- Prices must be valid numbers

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## CSS CLASSES

### Layout
- `.container` - Max-width container
- `.card` - Content card with shadow
- `.nav` - Header navigation

### Forms
- `.btn` - Primary button
- `.btn.ghost` - Secondary button
- `.btn.small` - Small button

### Tables
- `.market-table` - Market price table
- `.market-table th` - Table headers
- `.market-table td` - Table cells

### Colors
- `.price-up` - Green (profit)
- `.price-down` - Red (loss)
- `.muted` - Light gray text

### Responsive
- Breakpoints: 768px, 1200px
- Mobile-first design
- Flexible grid layouts

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## DASHBOARD PAGE API

### Functions

#### initDashboard()
Initializes dashboard page.
- Checks user authentication
- Loads user data
- Renders stat cards
- Creates chart
- Sets auto-update interval

#### updateDashboardStats()
Updates portfolio statistics.
- Calculates total value
- Determines holdings count
- Computes portfolio change
- Updates display

#### updatePortfolioChart()
Renders pie/doughnut chart.
- Uses Chart.js library
- Shows asset distribution
- Color-codes segments
- Auto-updates every 5s

#### updateRecentTransactions()
Displays last 10 transactions.
- Sorts by timestamp
- Shows buy/sell indicator
- Displays prices and amounts

#### updateTopPerformers()
Shows 3 best performers.
- Calculates percentage change
- Sorts by performance
- Shows current price
- Color-codes gains/losses

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## PORTFOLIO PAGE API

### Functions

#### initPortfolio()
Initializes portfolio page.
- Validates authentication
- Loads account data
- Renders summaries
- Updates every 5 seconds

#### updatePortfolioSummary()
Updates portfolio totals.
- Total value calculation
- Cash balance display
- Invested amount
- Overall return %

#### updateHoldingsDetail()
Shows detailed holdings.
- Individual coin values
- Current prices
- Quantities held
- Formatted displays

#### updateAllocation()
Renders allocation bars.
- Calculates percentages
- Creates visual bars
- Shows cash allocation
- Updates in real-time

#### updateStatistics()
Displays investment stats.
- Total transactions
- Buy/sell counts
- Average buy price
- Other metrics

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## ERROR HANDLING

Toast Messages:
- "Logged in successfully" - Success
- "Invalid email or password" - Auth error
- "Insufficient USD balance" - Trading error
- "You do not hold this cryptocurrency" - Sell error
- "Invalid quantity" - Input error

All errors show with error type ('error' class).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## EXTENDING THE APP

### Add New Cryptocurrency
1. Add to COINS array in app.js
2. Prices auto-initialize on first load
3. Available on market page

### Add New Feature
1. Create new .html file
2. Include app.js script
3. Add initialization function
4. Update navigation links

### Customize Styling
1. Edit styles.css
2. CSS variables in :root
3. Responsive breakpoints at end
4. All changes apply globally

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## DEBUGGING

Check Browser Console:
- F12 → Console tab
- View errors/warnings
- Test functions in console

Check LocalStorage:
- F12 → Application tab
- Select "Local Storage"
- View stored data
- Clear if needed

Common Issues:
- Data not loading: Check console for errors
- Prices not updating: Check setInterval
- Chart not showing: Verify Chart.js library loaded

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## PERFORMANCE

Optimization Tips:
- Use Chrome DevTools Performance tab
- Monitor real-time updates
- Check JavaScript execution time
- Review DOM updates
- Test on mobile devices

Current Performance:
- Fast page loads (<1s)
- Smooth real-time updates
- Efficient DOM manipulation
- Optimized JavaScript

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## TESTING CHECKLIST

- [ ] User registration with validation
- [ ] User login with correct credentials
- [ ] Login rejection with wrong password
- [ ] Market page loads prices
- [ ] Buy transaction works
- [ ] Sell transaction works
- [ ] Holdings update correctly
- [ ] Balance decreases on buy
- [ ] Balance increases on sell
- [ ] Dashboard loads
- [ ] Charts render
- [ ] Portfolio page loads
- [ ] Responsive on mobile
- [ ] Responsive on tablet
- [ ] Data persists after refresh

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## FUTURE ENHANCEMENTS

Potential additions:
- Real cryptocurrency API
- MongoDB backend
- Advanced charting (TradingView)
- Mobile app version
- WebSocket real-time updates
- Limit orders
- Stop losses
- Social features
- Multi-language support
- Dark mode toggle
- Export reports
- Advanced analytics

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## SUPPORT

For issues:
1. Check browser console (F12)
2. Review localStorage data
3. Check QUICKSTART.txt
4. Refer to README.md
5. Check this developer guide

Questions about implementation?
Review the source code comments in:
- app.js
- styles.css
- dashboard.html
- portfolio.html

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Last Updated:** November 10, 2025
**Version:** 2.0
**Status:** Complete
