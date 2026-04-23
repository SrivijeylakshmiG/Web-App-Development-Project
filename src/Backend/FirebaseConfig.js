import { initializeApp } from "firebase/app";

//* Authentication Services from firebase
import { getAuth } from "firebase/auth";

//*Database Services from firebase
import { getFirestore} from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAiN63jX5HVmV2a8P875HCgH8XCwx3tWAI",
    authDomain: "music-application-e0ecf.firebaseapp.com",
    projectId: "music-application-e0ecf",
    storageBucket: "music-application-e0ecf.firebasestorage.app",
    messagingSenderId: "71791014056",
    appId: "1:71791014056:web:337fc827841d6f731b529d"
  };

  //*Initialize firebase
  const firebaseApp = initializeApp(firebaseConfig);


  export let __AUTH = getAuth(firebaseApp);
  export let __DB = getFirestore(firebaseApp);

export default firebaseApp;