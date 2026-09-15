import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCmotP2Xs4qa3JguBsvzD9ayRTwzPft3B8",
  authDomain: "validate2tcc.firebaseapp.com",
  projectId: "validate2tcc",
  storageBucket: "validate2tcc.firebasestorage.app",
  messagingSenderId: "734175747253",
  appId: "1:734175747253:web:567ca103f3fbb69858b2fc",
  measurementId: "G-128FJ2PMDK",
};

const app = initializeApp(firebaseConfig);

export const analytics = getAnalytics(app);
export const db = getFirestore(app);