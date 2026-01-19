// This file is intended to be used in server-side code (e.g., server actions).
// It initializes Firebase without any client-side hooks or providers.

import { initializeApp, getApp, getApps, FirebaseApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';

import { firebaseConfig } from './config';

let firebaseApp: FirebaseApp;

// This function is idempotent, so it's safe to call it multiple times.
export function initializeFirebase() {
  if (!getApps().length) {
    initializeApp(firebaseConfig);
  }
  firebaseApp = getApp();
  const auth = getAuth(firebaseApp);
  const firestore = getFirestore(firebaseApp);
  return { firebaseApp, auth, firestore };
}
