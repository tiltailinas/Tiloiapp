
# Tiloi Property Managers - Mobile App (Expo)

This is an Expo React Native app scaffold for Tiloi Property Managers.

## What's included
- Login (email or phone)
- Dashboard (properties)
- Receipts list & view
- QR scanner to verify receipts
- Download/share PDF receipts (expects backend endpoints)

## How to run (development)
1. Install Node.js (18+ recommended) and Yarn/npm.
2. Install Expo CLI:
   ```
   npm install -g expo-cli
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Start the Expo dev server:
   ```
   npm run start
   ```
   Scan the QR code with Expo Go on your phone.

## How to build an Android APK (recommended: EAS)
1. Install EAS CLI:
   ```
   npm install -g eas-cli
   ```
2. Log in and configure:
   ```
   eas login
   eas build:configure
   ```
3. Build:
   ```
   eas build -p android --profile production
   ```
   Follow EAS instructions to download the final APK/AAB.

## Backend requirements
Ensure your backend provides these endpoints (HTTPS):
- POST /api/auth/login
- GET /api/properties
- GET /api/receipts
- GET /api/receipts/:id
- GET /api/receipts/:id/download (with Content-Disposition header)
- GET /verify-receipt.php?id=
- POST /api/payments
- POST /api/devices/register

See code in /src for expected shapes.
