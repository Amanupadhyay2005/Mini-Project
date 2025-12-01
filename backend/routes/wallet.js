const router = require('express').Router();
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const auth = require('../middleware/auth');

// Get wallet details
router.get('/', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId);
        res.json(user.wallet);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Buy cryptocurrency
router.post('/buy', auth, async (req, res) => {
    try {
        const { coin, amount, price } = req.body;
        const total = amount * price;
        
        const user = await User.findById(req.user.userId);
        
        // Check if user has enough USD
        if (user.wallet.usd < total) {
            return res.status(400).json({ message: 'Insufficient funds' });
        }

        // Update wallet
        const currentHolding = user.wallet.holdings.get(coin) || 0;
        user.wallet.holdings.set(coin, currentHolding + amount);
        user.wallet.usd -= total;

        await user.save();

        // Record transaction
        await new Transaction({
            userId: user._id,
            type: 'BUY',
            coin,
            amount,
            price,
            total
        }).save();

        res.json(user.wallet);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Sell cryptocurrency
router.post('/sell', auth, async (req, res) => {
    try {
        const { coin, amount, price } = req.body;
        const total = amount * price;
        
        const user = await User.findById(req.user.userId);
        
        // Check if user has enough crypto
        const currentHolding = user.wallet.holdings.get(coin) || 0;
        if (currentHolding < amount) {
            return res.status(400).json({ message: 'Insufficient cryptocurrency' });
        }

        // Update wallet
        user.wallet.holdings.set(coin, currentHolding - amount);
        user.wallet.usd += total;

        await user.save();

        // Record transaction
        await new Transaction({
            userId: user._id,
            type: 'SELL',
            coin,
            amount,
            price,
            total
        }).save();

        res.json(user.wallet);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Get transaction history
router.get('/transactions', auth, async (req, res) => {
    try {
        const transactions = await Transaction.find({ userId: req.user.userId })
            .sort({ timestamp: -1 });
        res.json(transactions);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;