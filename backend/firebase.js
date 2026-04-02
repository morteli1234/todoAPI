const { initializeApp } = require("firebase/app");
const {
  getFirestore,
  doc,
  setDoc,
  collection,
  getDocs,
  query,
  deleteDoc,
} = require("firebase/firestore");
const { environment } = require("./environment");

const firebaseConfig = environment.firebase;

let app;
let firestoreDb;

const initializeFirebaseApp = () => {
  try {
    app = initializeApp(firebaseConfig);
    firestoreDb = getFirestore(app);
    return app;
  } catch (error) {
    console.error("Error initializing Firebase:", error);
    throw error;
  }
};

const addTodo = async (title) => {
  const payload = {
    title,
    completed: false,
    userId: 1,
    //createdAt: new Date(),
  };

  const documentRef = doc(firestoreDb, "todo", crypto.randomUUID());
  await setDoc(documentRef, payload);

  return {
    id: documentRef.id,
    ...payload,
  };
};

const getTodos = async () => {
  const collectionRef = collection(firestoreDb, "todo");
  const q = query(collectionRef);
  const docSnap = await getDocs(q);

  const finalData = [];
  docSnap.forEach((docItem) => {
    finalData.push({
      id: docItem.id,
      ...docItem.data(),
    });
  });

  return finalData;
};

const deleteTodo = async (id) => {
  const documentRef = doc(firestoreDb, "todo", id);
  await deleteDoc(documentRef);
};

const getFirestoreDb = () => firestoreDb;

module.exports = {
  initializeFirebaseApp,
  app,
  firestoreDb,
  addTodo,
  getTodos,
  deleteTodo,
  getFirestoreDb,
};
