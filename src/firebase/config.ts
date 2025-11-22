import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAu3estu_fgE6dLWBtNXQkncx9rzj7Ovc0",
  authDomain: "candy-mrcha.firebaseapp.com",
  projectId: "candy-mrcha",
  storageBucket: "candy-mrcha.firebasestorage.app",
  messagingSenderId: "176764051358",
  appId: "1:176764051358:web:7b1b08d0de17c9952c808f",
  measurementId: "G-6YZE7BZW21",
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);
export { analytics };
export default app;
