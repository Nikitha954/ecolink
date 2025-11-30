# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Seeding Firebase (demo data)

If you want to populate your Firebase project (Firestore + Auth) with a demo user and a few posts, follow these steps.

1) Enable Email/Password sign-in in your Firebase Console (Authentication → Sign-in method → Email/Password).

2) Create a Service Account in Firebase Console (Project settings → Service accounts) and download the JSON key.

3) From the project root, run the seeder (example):

On macOS / Linux:

```bash
GOOGLE_APPLICATION_CREDENTIALS=./serviceAccountKey.json npm run seed
```

On Windows (PowerShell):

```powershell
$env:GOOGLE_APPLICATION_CREDENTIALS = './serviceAccountKey.json'
npm run seed
```

4) Default demo credentials created by the seeder:
- email: admin@ecolink.com
- password: password123

Notes:
- The seeder script is at `tools/firebase-seed.cjs` and requires a valid Firebase service account JSON or ADC set via the `GOOGLE_APPLICATION_CREDENTIALS` environment variable.
- If you'd rather create demo users manually you can use the Firebase Console → Authentication → Users.

## Local Emulator (recommended for safe development)

If you prefer not to use production Firebase credentials, run the Firebase Emulator Suite locally and seed it. This keeps all data local to your machine.

Prerequisites
- Java JDK 21 or later (required for Firestore emulator). Check with:

```powershell
java -version
```

- Node.js and npm already used by this project.

Install and run emulators

1) Install the Firebase CLI tools (if not already installed):

```powershell
npm install -g firebase-tools
```

2) Start the emulators from project root. There are two options:

- Start a minimal set (Auth + Firestore) using the existing script:

```powershell
npm run emulators:start
```

- Start the full emulator suite configured in `firebase.json` (recommended for full local testing):

```powershell
npm run emulators:all
# OR use npx directly
npx firebase emulators:start
```

The emulator UI is available on port 4000.

Note: the Firestore emulator in this project uses port 8082 (previously 8081/8080) to avoid common local conflicts.

Seeding the emulator

Once the emulators are running, open a new terminal and run the seeder in emulator mode.

The project now includes a cross-platform script so you can simply run (works on macOS / Linux / Windows PowerShell):

```powershell
npm run seed:emulator
```

If you prefer not to add the cross-platform helper, set the environment variable yourself in PowerShell and run the seeder (alternative manual approach):

```powershell
$env:USE_FIREBASE_EMULATOR = '1'
npm run seed
```

3) After seeding, open the emulator UI (http://localhost:4000) to inspect Firestore and Auth, and use the demo credentials (admin@ecolink.com / password123) from the seeder to sign in locally.

Client-side emulator support

The app is now configured to automatically connect to the emulators when running on `localhost` or when the Vite env `VITE_USE_FIREBASE_EMULATOR` is set to `1`. You can also force emulator mode in Vite by creating a `.env` file in project root with:

```
VITE_USE_FIREBASE_EMULATOR=1
```

This will let the app use the Auth and Firestore emulators instead of the real Firebase project.

