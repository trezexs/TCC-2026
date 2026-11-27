import { initializeApp, getApps, getApp } from "firebase/app";
import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  getFirestore,
  Firestore,
} from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCmotP2Xs4qa3JguBsvzD9ayRTwzPft3B8",
  authDomain: "validate2tcc.firebaseapp.com",
  projectId: "validate2tcc",
  storageBucket: "validate2tcc.firebasestorage.app",
  messagingSenderId: "734175747253",
  appId: "1:734175747253:web:567ca103f3fbb69858b2fc",
  measurementId: "G-128FJ2PMDK",
};

export const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

let firestoreDb: Firestore;
try {
  firestoreDb = initializeFirestore(app, {
    localCache: persistentLocalCache({
      tabManager: persistentMultipleTabManager(),
    }),
  });
} catch {
  firestoreDb = getFirestore(app);
}

export const db = firestoreDb;
export const auth = getAuth(app);

export const analytics = typeof window !== "undefined"
  ? isSupported().then((yes) => (yes ? getAnalytics(app) : null)).catch(() => null)
  : null;
