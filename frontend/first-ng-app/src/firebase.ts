import { initializeApp } from 'firebase/app';
import { doc, getFirestore, setDoc, collection, getDocs, query, where } from 'firebase/firestore';
import { environment } from './environments/environment';

const firebaseConfig = environment.firebase;

let app: any;
let firestoreDb: any;

const initializeFirebaseApp = () => {
  try {
    app = initializeApp(firebaseConfig);
    firestoreDb = getFirestore();
    return app;
  } catch (error) {
    console.error('Error initializing Firebase:', error);
    throw error;
  }
};

const uploadProcessedTodos = async () => {
  const todo = {
    title: 'Buy milk',
    completed: false,
    createdAt: new Date(),
  };

  try {
    const documentRef = doc(firestoreDb, 'todo', 'dsJoOCzwcb1Eujrr0q03');
    let dataUpdated = await setDoc(documentRef, todo);
    return dataUpdated;
  } catch (error) {
    console.error('Error uploading processed todos:', error);
    throw error;
  }
};

const getTheData = async () => {
  try {
    const collenctionRef = collection(firestoreDb, 'todo');
    const finalData: any[] = [];
    const q = query(
      collenctionRef,
      where('key3', '>=', new Date('2026-04-04T00:00:00Z')),
      where('key3', '<=', new Date('2026-04-30T04:00:00Z')),
    );

    const docSnap = await getDocs(q);

    docSnap.forEach((doc) => {
      const data = doc.data();

      finalData.push({
        key1: data['key1'],
        key2: data['key2'],
        key3: data['key3'].toDate(),
      });
    });
    return finalData;
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  }
};

const getFirebaseApp = () => app;
const getFirestoreDb = () => firestoreDb;

export { getFirebaseApp, getFirestoreDb, initializeFirebaseApp, uploadProcessedTodos, getTheData };
