#!/bin/bash

echo "========================================"
echo "  3I Express - Firebase Hosting Deploy"
echo "========================================"
echo ""

echo "[1/4] Checking Firebase CLI..."
if ! command -v firebase &> /dev/null; then
    echo "Installing Firebase CLI..."
    npm install -g firebase-tools
fi

echo ""
echo "[2/4] Copying files to public folder..."
cp "Landing.html" "public/index.html"
cp "Log&Sign.html" "public/"
cp "customer_dashboard.html" "public/"
cp "driver_shuttle.html" "public/"
cp "driver_longhaul.html" "public/"
cp "settings.html" "public/"
cp "support.html" "public/"
cp "history.html" "public/"
cp "info.html" "public/"
cp "order-details.html" "public/"

echo "Copying Admin folder..."
cp -r "Admin" "public/"

echo "Files copied successfully!"
echo ""

echo "[3/4] Checking Firebase login status..."
if ! firebase projects:list &> /dev/null; then
    echo "Please login to Firebase..."
    firebase login
fi

echo ""
echo "[4/4] Deploying to Firebase Hosting..."
echo ""
firebase deploy --only hosting

echo ""
echo "========================================"
echo "  Deployment completed!"
echo "  Website: https://httt-10da1.web.app"
echo "========================================"





