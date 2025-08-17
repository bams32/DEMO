// Import Firebase SDKs
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Config Firebase (tu as déjà ajouté les bonnes clés 👌)
const firebaseConfig = {
  apiKey: "AIzaSyBIeiyQgjkWO0HYBGO8cWsfaRiwFSJLdqY",
  authDomain: "afriklink-ebc21.firebaseapp.com",
  projectId: "afriklink-ebc21",
  storageBucket: "afriklink-ebc21.firebasestorage.app",
  messagingSenderId: "68630214953",
  appId: "1:68630214953:web:94256f29c3fd43bec25f38"
};

// Initialisation
const app = initializeApp(firebaseConfig);

// Services Firebase
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Export pour utiliser dans app.js
export { auth, db, storage };
