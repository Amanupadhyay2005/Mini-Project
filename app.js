// app.js - Fully Functional Crypto Exchange
(function() {
    'use strict';
    
    const INITIAL_USD = 10000;
    const COINS = [
        { id: 'BTC', name: 'Bitcoin', price: 56000 },
        { id: 'ETH', name: 'Ethereum', price: 3200 },
        { id: 'BNB', name: 'Binance Coin', price: 650 },
        { id: 'LTC', name: 'Litecoin', price: 150 },
        { id: 'ADA', name: 'Cardano', price: 1.2 }
    ];

    // Initialize coins in storage
    function initCoins() {
        if (!localStorage.getItem('mcx_coins')) {
            save('mcx_coins', COINS);
            const prices = {};
            COINS.forEach(coin => prices[coin.id] = coin.price);
            save('mcx_prices', prices);
        }
    }

    // Helper to get current prices
    function getPrices() {
        let prices = load('mcx_prices', {});
        const coins = load('mcx_coins', COINS);
        
        if (Object.keys(prices).length === 0) {
            coins.forEach(coin => prices[coin.id] = coin.price);
            save('mcx_prices', prices);
        }
        
        return prices;
    }

    // ========== STORAGE ==========
    function load(key, fallback) {
        try {
            return JSON.parse(localStorage.getItem(key)) ?? fallback;
        } catch (e) {
            return fallback;
        }
    }

    function save(key, val) {
        localStorage.setItem(key, JSON.stringify(val));
    }

    // ========== UTILITIES ==========
    function fmt(n) {
        return n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => toast.classList.add('show'), 100);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // ========== AUTHENTICATION ==========
    function login(email, password) {
        if (!email || !password) {
            showToast('Please enter email and password', 'error');
            return;
        }

        const users = load('mcx_users', {});
        
        if (users[email] && users[email].password === password) {
            const user = { email, loginTime: Date.now() };
            save('mcx_currentUser', user);
            showToast('Logged in successfully');
            setTimeout(() => location.href = 'market.html', 500);
        } else {
            showToast('Invalid email or password', 'error');
        }
    }

    function register(email, password, confirmPassword) {
        if (!email || !password) {
            showToast('Please fill in all fields', 'error');
            return;
        }

        if (password !== confirmPassword) {
            showToast('Passwords do not match', 'error');
            return;
        }

        if (password.length < 6) {
            showToast('Password must be at least 6 characters', 'error');
            return;
        }

        const users = load('mcx_users', {});
        
        if (users[email]) {
            showToast('Email already registered', 'error');
            return;
        }

        users[email] = {
            password: password,
            createdAt: Date.now()
        };
        save('mcx_users', users);

        // Create user account
        const accounts = load('mcx_accounts', {});
        accounts[email] = {
            usd: INITIAL_USD,
            holdings: {},
            transactions: [],
            createdAt: Date.now()
        };
        save('mcx_accounts', accounts);

        showToast('Account created successfully! Please login.');
        setTimeout(() => location.href = 'login.html', 500);
    }

    function logout() {
        localStorage.removeItem('mcx_currentUser');
        showToast('Logged out');
        setTimeout(() => location.href = 'page1.html', 500);
    }

    function getCurrentUser() {
        return load('mcx_currentUser', null);
    }

    // ========== PAGE: HOME ==========
    function initHome() {
        const user = getCurrentUser();
        const nav = document.querySelector('nav');
        
        if (user && nav) {
            nav.innerHTML += `<a href="dashboard.html" style="color: var(--primary); font-weight: 600;">Dashboard</a><a href="#" onclick="logout(); return false;">Logout</a>`;
        }
        
        initCoins();
    }

    // ========== PAGE: LOGIN ==========
    function initLogin() {
        const form = document.getElementById('loginForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = form.email.value.trim();
            const password = form.password.value.trim();
            login(email, password);
        });
    }

    // ========== PAGE: REGISTER ==========
    function initRegister() {
        const form = document.getElementById('registerForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = form.email.value.trim();
            const password = form.password.value;
            const confirm = form.confirm.value;
            register(email, password, confirm);
        });
    }

    // ========== PAGE: MARKET ==========
    function initMarket() {
        const user = getCurrentUser();
        if (!user) {
            location.href = 'login.html';
            return;
        }

        const userLabel = document.getElementById('currentUser');
        const usdLabel = document.getElementById('usdBalance');
        const tbody = document.querySelector('#marketTable tbody');
        const holdingsList = document.getElementById('holdingsList');
        
        if (!tbody) return;

        let account = load('mcx_accounts', {})[user.email] || {
            usd: INITIAL_USD,
            holdings: {},
            transactions: [],
            createdAt: Date.now()
        };

        let prices = COINS.map(c => ({
            ...c,
            last: c.price,
            change: 0
        }));

        if (userLabel) userLabel.textContent = user.email;
        if (usdLabel) usdLabel.textContent = fmt(account.usd);

        function renderTable() {
            tbody.innerHTML = '';
            prices.forEach(coin => {
                const holding = account.holdings[coin.id] || 0;
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><strong>${coin.id}</strong><br><small class="muted">${coin.name}</small></td>
                    <td>$${fmt(coin.price)}</td>
                    <td class="${coin.change >= 0 ? 'price-up' : 'price-down'}">
                        ${coin.change >= 0 ? '↑' : '↓'} ${fmt(Math.abs(coin.change))}
                    </td>
                    <td>${fmt(holding)} <small class="muted">(≈$${fmt(holding * coin.price)})</small></td>
                    <td>
                        <button class="btn small" onclick="window.buyCoin('${coin.id}', ${coin.price})">Buy</button>
                        <button class="btn ghost small" onclick="window.sellCoin('${coin.id}', ${coin.price})">Sell</button>
                    </td>
                `;
                tbody.appendChild(tr);
            });
        }

        function renderHoldings() {
            const entries = Object.entries(account.holdings).filter(([, qty]) => qty > 0);
            if (entries.length === 0) {
                holdingsList.textContent = '(none)';
                return;
            }

            const html = entries.map(([coin, qty]) => {
                const price = prices.find(p => p.id === coin)?.price || 0;
                return `<div class="holding-item">
                    <strong>${coin}</strong>: ${fmt(qty)} coins ≈ <strong>$${fmt(qty * price)}</strong>
                </div>`;
            }).join('');
            
            holdingsList.innerHTML = html;
        }

        function updatePrices() {
            prices = prices.map(coin => {
                const change = (Math.random() - 0.5) * 0.02; // ±1% max
                const newPrice = Math.max(0.01, coin.price * (1 + change));
                return {
                    ...coin,
                    change: newPrice - coin.price,
                    last: coin.price,
                    price: newPrice
                };
            });
            
            // Save prices for dashboard
            const priceData = {};
            prices.forEach(p => priceData[p.id] = p.price);
            save('mcx_prices', priceData);
            
            renderTable();
        }

        window.buyCoin = function(coinId, price) {
            const qtyStr = prompt(`Buy how many ${coinId}? (Current price: $${fmt(price)})`, '0.01');
            if (!qtyStr) return;

            const qty = parseFloat(qtyStr);
            if (isNaN(qty) || qty <= 0) {
                showToast('Invalid quantity', 'error');
                return;
            }

            const total = qty * price;
            if (total > account.usd) {
                showToast('Insufficient USD balance', 'error');
                return;
            }

            account.usd -= total;
            account.holdings[coinId] = (account.holdings[coinId] || 0) + qty;
            account.transactions = account.transactions || [];
            account.transactions.push({
                type: 'BUY',
                coin: coinId,
                amount: qty,
                price: price,
                total: total,
                timestamp: Date.now()
            });

            saveAccount();
            renderTable();
            renderHoldings();
            usdLabel.textContent = fmt(account.usd);
            showToast(`Bought ${fmt(qty)} ${coinId} for $${fmt(total)}`);
        };

        window.sellCoin = function(coinId, price) {
            const holding = account.holdings[coinId] || 0;
            if (holding <= 0) {
                showToast('You do not hold this cryptocurrency', 'error');
                return;
            }

            const qtyStr = prompt(`Sell how many ${coinId}? (You have ${fmt(holding)})`, fmt(holding));
            if (!qtyStr) return;

            const qty = parseFloat(qtyStr);
            if (isNaN(qty) || qty <= 0 || qty > holding) {
                showToast('Invalid quantity', 'error');
                return;
            }

            const proceeds = qty * price;
            account.usd += proceeds;
            account.holdings[coinId] -= qty;
            if (account.holdings[coinId] <= 0) delete account.holdings[coinId];
            
            account.transactions = account.transactions || [];
            account.transactions.push({
                type: 'SELL',
                coin: coinId,
                amount: qty,
                price: price,
                total: proceeds,
                timestamp: Date.now()
            });

            saveAccount();
            renderTable();
            renderHoldings();
            usdLabel.textContent = fmt(account.usd);
            showToast(`Sold ${fmt(qty)} ${coinId} for $${fmt(proceeds)}`);
        };

        function saveAccount() {
            const accounts = load('mcx_accounts', {});
            accounts[user.email] = account;
            save('mcx_accounts', accounts);
        }

        renderTable();
        renderHoldings();
        setInterval(updatePrices, 3000 + Math.random() * 2000);
    }

    // ========== GLOBAL FUNCTIONS ==========
    window.logout = logout;

    // ========== ROUTING ==========
    function start() {
        const path = location.pathname;
        
        if (path.includes('page1.html') || path.endsWith('/')) {
            initHome();
        } else if (path.includes('login.html')) {
            initLogin();
        } else if (path.includes('register.html')) {
            initRegister();
        } else if (path.includes('market.html')) {
            initMarket();
        }
    }

    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
