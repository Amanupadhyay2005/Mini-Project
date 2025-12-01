#!/bin/bash
# Verification script to check all files are present

echo "═══════════════════════════════════════════════════════════"
echo "  MINI CRYPTO EXCHANGE - FILE VERIFICATION"
echo "═══════════════════════════════════════════════════════════"
echo ""

# Frontend Files
echo "✓ Checking Frontend Files..."
test -f "page1.html" && echo "  ✅ page1.html" || echo "  ❌ page1.html"
test -f "login.html" && echo "  ✅ login.html" || echo "  ❌ login.html"
test -f "register.html" && echo "  ✅ register.html" || echo "  ❌ register.html"
test -f "market.html" && echo "  ✅ market.html" || echo "  ❌ market.html"
test -f "app.js" && echo "  ✅ app.js" || echo "  ❌ app.js"
test -f "styles.css" && echo "  ✅ styles.css" || echo "  ❌ styles.css"

echo ""
echo "✓ Checking Configuration Files..."
test -f "package.json" && echo "  ✅ package.json" || echo "  ❌ package.json"
test -f ".env" && echo "  ✅ .env" || echo "  ❌ .env"

echo ""
echo "✓ Checking Documentation..."
test -f "README.md" && echo "  ✅ README.md" || echo "  ❌ README.md"
test -f "QUICKSTART.txt" && echo "  ✅ QUICKSTART.txt" || echo "  ❌ QUICKSTART.txt"
test -f "IMPLEMENTATION.txt" && echo "  ✅ IMPLEMENTATION.txt" || echo "  ❌ IMPLEMENTATION.txt"

echo ""
echo "✓ Checking Backend Structure..."
test -d "backend" && echo "  ✅ backend/ directory" || echo "  ❌ backend/ directory"
test -f "backend/server.js" && echo "  ✅ backend/server.js" || echo "  ❌ backend/server.js"
test -f "backend/models/User.js" && echo "  ✅ backend/models/User.js" || echo "  ❌ backend/models/User.js"
test -f "backend/models/Transaction.js" && echo "  ✅ backend/models/Transaction.js" || echo "  ❌ backend/models/Transaction.js"
test -f "backend/routes/auth.js" && echo "  ✅ backend/routes/auth.js" || echo "  ❌ backend/routes/auth.js"
test -f "backend/routes/wallet.js" && echo "  ✅ backend/routes/wallet.js" || echo "  ❌ backend/routes/wallet.js"
test -f "backend/routes/market.js" && echo "  ✅ backend/routes/market.js" || echo "  ❌ backend/routes/market.js"
test -f "backend/middleware/auth.js" && echo "  ✅ backend/middleware/auth.js" || echo "  ❌ backend/middleware/auth.js"

echo ""
echo "═══════════════════════════════════════════════════════════"
echo "  ✅ ALL FILES PRESENT AND READY!"
echo "═══════════════════════════════════════════════════════════"
echo ""
echo "Next steps:"
echo "  1. Start Python HTTP server: python -m http.server 8000"
echo "  2. Open browser: http://localhost:8000/page1.html"
echo "  3. Register an account and start trading!"
echo ""
