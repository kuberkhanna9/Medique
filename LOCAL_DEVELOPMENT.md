# Run MedBee locally

The main app is in `mobile/` (React Native with Expo SDK 58). `LandingPage/` and `AISales/` are separate static sites. The repository root has convenience scripts for the app and services.

## iPhone with Expo Go

Use Expo Go supporting SDK 58. Sign in to the same Expo account on the PC and iPhone. From this repository root:

```powershell
npm --prefix mobile ci
npx --prefix mobile expo login
npm run start:go
```

Connect both devices to the same Wi-Fi and scan Expo's QR code with the iPhone Camera app. Allow Expo Go access to your local network when prompted. Keep the development server running. The terminal must print `Using Expo Go`.

If this PC has VPN or virtual network adapters, start from the `mobile` directory with the Wi-Fi IP explicitly selected:

```powershell
$env:REACT_NATIVE_PACKAGER_HOSTNAME = '<your-computer-Wi-Fi-IP>'
npm run start:go
```

iPhone maps use Apple Maps in Expo Go. AI services still require the optional API configuration below. Any local backend URL used by your iPhone must use the PC's Wi-Fi address; `localhost` on an iPhone refers to the iPhone itself.

The checked-in Android native project predates this SDK upgrade. It is not used by Expo Go; migrate or regenerate that project before making a standalone Android development build.

## Browser on this PC

From the repository root:

```powershell
npm --prefix mobile ci
npm start
```

Open the local URL printed by Expo (normally http://localhost:8081). Keep the terminal running; press Ctrl+C to stop it.

The existing Sign In button opens the dashboard without authentication. Sign Up is also a placeholder. Most screen data is kept in memory and resets when the app reloads. No database is needed to explore this UI.

The browser displays a map placeholder because the existing map library targets Android and iOS. Native maps remain available in native builds.

## Optional AI and doctor search configuration

Copy `mobile/.env.example` to `mobile/.env` and supply your own values. Restart Expo after changing environment variables. The Gemini URL must be a complete `generateContent` endpoint for a model available to your account. Expo's `EXPO_PUBLIC_*` values are included in client code; use a backend proxy before deploying with private credentials.

AI chat, health summaries, and doctor searches require their respective API configuration and service access. They do not work with blank configuration. Browser requests to external services may also be limited by those services' CORS policies.

## Optional backend API

The current mobile sign-in UI is not wired to this API. To run it separately, first run MongoDB locally or supply a MongoDB connection string in `backend/.env`:

```dotenv
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/Medique
JWT_SECRET=replace-with-a-random-local-secret
```

```powershell
npm --prefix backend ci
npm run start:api
```

The API exposes http://localhost:5000/health and an admin login at http://localhost:5000/admin/login. A running API without a connected database cannot provide account or record storage.

## Optional PDF extraction service

```powershell
npm install
npm run start:pdf
```

This serves POST http://localhost:4000/extract-text. The original PDF upload screens use native file APIs and may need additional browser-specific work; starting this service alone does not make the full PDF workflow browser compatible.
