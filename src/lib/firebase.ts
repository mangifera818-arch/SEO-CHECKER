
import { initializeApp, getApps, getApp, FirebaseOptions } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig: FirebaseOptions = {
  apiKey: "AIzaSyBgHB3MtFQaLVdp08bpXXvGsTcRxg3-ZFU",
  authDomain: "tubeseo-x46q0.firebaseapp.com",
  projectId: "tubeseo-x46q0",
  storageBucket: "tubeseo-x46q0.firebasestorage.app",
  messagingSenderId: "554660681404",
  appId: "1:554660681404:web:4752d467a78b5fa34f22b9",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
