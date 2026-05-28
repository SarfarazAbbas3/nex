import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBz6e-t8lV41LcDUaflhnZE0HOv1nQ2tvM",
  authDomain: "talent-showcase-platform-27614.firebaseapp.com",
  databaseURL: "https://talent-showcase-platform-27614-default-rtdb.firebaseio.com",
  projectId: "talent-showcase-platform-27614",
  storageBucket: "talent-showcase-platform-27614.appspot.com",
  messagingSenderId: "655590425794",
  appId: "1:655590425794:web:9f47425aa40a78afca675b"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);

export default app;