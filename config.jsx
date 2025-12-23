// // src/firebase/config.js
// import { initializeApp, getApps } from 'firebase/app';
// import { getAuth, connectAuthEmulator } from 'firebase/auth';
// import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
// import { getStorage, connectStorageEmulator } from 'firebase/storage';
// import { getAnalytics, isSupported } from 'firebase/analytics';

// const firebaseConfig = {
//   apiKey: "AIzaSyCjTQsV8EoOoKBYxdiOCC5Wx40ynqDawFI",
//   authDomain: "iot-stress-and-diabet--system.firebaseapp.com",
//   databaseURL: "https://iot-stress-and-diabet--system.firebaseio.com",
//   projectId: "iot-stress-and-diabet--system",
//   storageBucket: "iot-stress-and-diabet--system.appspot.com",
//   messagingSenderId: "60553792206",
//   appId: "1:60553792206:web:dc60e993f546e094f95e9f",
//   measurementId: "G-5Z0JTJCYC6"
// };



// // Initialize Firebase
// let firebaseApp;
// let analytics = null;

// // Check if Firebase is already initialized to avoid duplicates
// if (!getApps().length) {
//   firebaseApp = initializeApp(firebaseConfig);
  
//   // Initialize Analytics only in browser and if supported
//   if (typeof window !== 'undefined') {
//     isSupported().then(supported => {
//       if (supported) {
//         analytics = getAnalytics(firebaseApp);
//       }
//     });
//   }
// } else {
//   firebaseApp = getApps()[0];
// }

// // Initialize services
// const auth = getAuth(firebaseApp);
// const db = getFirestore(firebaseApp);
// const storage = getStorage(firebaseApp);

// // Connect to emulators in development
// if (import.meta.env.VITE_USE_FIREBASE_EMULATORS === 'true') {
//   try {
//     connectAuthEmulator(auth, 'http://localhost:9099');
//     connectFirestoreEmulator(db, 'localhost', 8080);
//     connectStorageEmulator(storage, 'localhost', 9199);
//     console.log('✅ Firebase emulators connected');
//   } catch (error) {
//     console.warn('⚠️ Emulator connection failed:', error.message);
//   }
// }

// // Export services
// export { firebaseApp, auth, db, storage, analytics };





import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database'; // Add Realtime Database
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyCjTQsV8EoOoKBYxdiOCC5Wx40ynqDawFI",
  authDomain: "iot-stress-and-diabet--system.firebaseapp.com",
  databaseURL: "https://iot-stress-and-diabet--system-default-rtdb.firebaseio.com",
  projectId: "iot-stress-and-diabet--system",
  storageBucket: "iot-stress-and-diabet--system.firebasestorage.app",
  messagingSenderId: "60553792206",
  appId: "1:60553792206:web:44a30a3a303f48bef95e9f",
  measurementId: "G-6KSP4W0XEF"
};

// Initialize Firebase
let firebaseApp;
let analytics = null;

if (!getApps().length) {
  firebaseApp = initializeApp(firebaseConfig);
  
  if (typeof window !== 'undefined') {
    isSupported().then(supported => {
      if (supported) {
        analytics = getAnalytics(firebaseApp);
      }
    });
  }
} else {
  firebaseApp = getApps()[0];
}

// Initialize services
const auth = getAuth(firebaseApp);
const db = getFirestore(firebaseApp);
const realtimeDb = getDatabase(firebaseApp); // Add Realtime Database
const storage = getStorage(firebaseApp);

// Export services
export { firebaseApp, auth, db, realtimeDb, storage, analytics };



