const router = require('express').Router();
const auth = require('../middleware/auth');

let prices = [
    {id:'BTC', name:'Bitcoin', price:56000},
    {id:'ETH', name:'Ethereum', price:3200},
    {id:'LTC', name:'Litecoin', price:150}
];

// Update prices every 5 seconds with small random changes
setInterval(() => {
    prices = prices.map(coin => {
        const change = (Math.random() - 0.5) * 0.01; // ±0.5% max change
        return {
            ...coin,
            price: Math.max(0.01, coin.price * (1 + change))
        };
    });
}, 5000);

// Get current prices
router.get('/prices', auth, (req, res) => {
    res.json(prices);
});

module.exports = {
    router,
    getCurrentPrices: () => prices
};