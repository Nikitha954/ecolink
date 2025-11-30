/**
 * tools/firebase-seed.cjs
 *
 * Seed a Firebase project (Firestore + Auth) with a demo user and sample posts.
 * Usage (recommended):
 * 1) Create a Service Account in Firebase Console > Project settings > Service accounts
 *    and download the JSON file.
 * 2) Run locally like:
 *    GOOGLE_APPLICATION_CREDENTIALS=./path/to/serviceAccountKey.json node tools/firebase-seed.cjs
 *
 * The script will create a demo auth user and several posts in Firestore under `posts`.
 */

const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

async function main() {
  try {
    // Determine whether to target emulators or a real project.
    const useEmulator = process.env.USE_FIREBASE_EMULATOR === '1' || process.env.USE_FIREBASE_EMULATOR === 'true';

    // The admin SDK will pick up GOOGLE_APPLICATION_CREDENTIALS if present.
    // Optionally pass path as first arg: node tools/firebase-seed.cjs ./key.json
    const argPath = process.argv[2];
    if (argPath) {
      const keyPath = path.resolve(argPath);
      if (!fs.existsSync(keyPath)) throw new Error('Service account file not found: ' + keyPath);
      admin.initializeApp({ credential: admin.credential.cert(require(keyPath)) });
    } else if (!admin.apps.length) {
      // If emulator flagged, initialize with a projectId and point to emulator hosts
      if (useEmulator) {
        // set emulator env variables if they're missing (default ports match firebase.json)
        process.env.FIRESTORE_EMULATOR_HOST = process.env.FIRESTORE_EMULATOR_HOST || 'localhost:8082';
        process.env.FIREBASE_AUTH_EMULATOR_HOST = process.env.FIREBASE_AUTH_EMULATOR_HOST || 'localhost:9099';
        process.env.GCLOUD_PROJECT = process.env.GCLOUD_PROJECT || 'ecolink-emulator';
        admin.initializeApp({ projectId: process.env.GCLOUD_PROJECT });
      } else {
        // If env var set, admin will initialize automatically using ADC
        admin.initializeApp();
      }
    }

    const auth = admin.auth();
    const db = admin.firestore();

    console.log('Seeding Firebase project:', admin.instanceId ? admin.instanceId() : '(admin initialized)');

    // Create demo user (email/password)
    const demoEmail = process.env.DEMO_EMAIL || 'admin@ecolink.com';
    const demoPassword = process.env.DEMO_PASSWORD || 'password123';
    let userRecord;
    try {
      // try to fetch existing user by email
      userRecord = await auth.getUserByEmail(demoEmail);
      console.log('User already exists:', demoEmail, 'uid=', userRecord.uid);
    } catch (err) {
      console.log('Creating demo user:', demoEmail);
      userRecord = await auth.createUser({ email: demoEmail, password: demoPassword, displayName: 'Eco Admin' });
      // Optionally set custom claims
      await auth.setCustomUserClaims(userRecord.uid, { demo: true, role: 'admin' });
      console.log('Created user uid=', userRecord.uid);
    }

    // Ensure user has a corresponding document in /users for frontend usage
    const userDocRef = db.collection('users').doc(userRecord.uid);
    await userDocRef.set({
      name: userRecord.displayName || 'Eco Admin',
      email: userRecord.email,
      photoURL: userRecord.photoURL || `https://randomuser.me/api/portraits/men/32.jpg`,
      credits: 150,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    }, { merge: true });

    // Create sample posts
    const postsRef = db.collection('posts');
    const samplePosts = [
      {
        headline: 'Community Cleanup at Riverside Park',
        content: 'Join neighbors this Saturday for a clean-up at Riverside Park. Bring gloves and water.',
        author: { uid: userRecord.uid, name: userRecord.displayName || 'Eco Admin', photoURL: userRecord.photoURL || '' },
        ecoScore: 85,
        category: 'Community',
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        likes: [],
        comments: []
      },
      {
        headline: 'Composting 101 — Free Workshop',
        content: 'Learn to compost at home with simple steps. Materials will be provided.',
        author: { uid: userRecord.uid, name: userRecord.displayName || 'Eco Admin', photoURL: userRecord.photoURL || '' },
        ecoScore: 90,
        category: 'Education',
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        likes: [],
        comments: []
      },
      {
        headline: 'Local Bike-Share Expansion',
        content: 'Our city council voted to expand bike-share locations to 10 new areas.',
        author: { uid: userRecord.uid, name: userRecord.displayName || 'Eco Admin', photoURL: userRecord.photoURL || '' },
        ecoScore: 75,
        category: 'Announcements',
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        likes: [],
        comments: []
      }
    ];

    for (const p of samplePosts) {
      const docRef = postsRef.doc();
      await docRef.set(p);
      console.log('Inserted post', docRef.id, p.headline);
    }

    console.log('\nSeeding finished. Demo credentials:');
    console.log('  email:', demoEmail);
    console.log('  password:', demoPassword);
    console.log('\nNext: Enable Email/Password sign-in in Firebase Console if you haven\'t already.');

    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err.message || err);
    console.error(err.stack || '');
    process.exit(1);
  }
}

// run the main function
main();
