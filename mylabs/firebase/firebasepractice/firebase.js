import { initializeApp } from "firebase/app";

//TODO: Replace the following with your app's Firebase configuration
const firebaseConfig = {
    // ...
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

async function getCities(db) {
    const citiesCol = collection(db, 'cities');
    const citySnapshot = await getDocs(citiesCol)
    const cityList = citySnapshot.docs.map(doc => doc.data()); 
    return cityList;
}