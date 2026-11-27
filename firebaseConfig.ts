// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAzDoW1qfvCgCEuuydy7UcAhcgnEn1J6RA",
  authDomain: "denisse-incident.firebaseapp.com",
  projectId: "denisse-incident",
  storageBucket: "denisse-incident.firebasestorage.app",
  messagingSenderId: "631700955688",
  appId: "1:631700955688:web:b68ad74cf931104f318b1d",
  measurementId: "G-EQWG89MWZ8",
};

// Initialize Firebase
//const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

let auth: Auth;
try {
  auth = initializeApp(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch {
  auth = getAuth(app);
}

const db: Firestore = getFirestore(app);

export { app, auth, db };
