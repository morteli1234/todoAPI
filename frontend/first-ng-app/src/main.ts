import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { environment } from './environments/environment';
import { uploadProcessedTodos, initializeFirebaseApp, getTheData } from './firebase';

initializeFirebaseApp();

declare global {
  interface Window {
    uploadProcessedTodosTest?: () => Promise<void>;
    getTheDataTest?: () => Promise<void>;
  }
}

if (!environment.production) {
  // Makes it easy to test from DevTools: window.uploadProcessedTodosTest()
  window.uploadProcessedTodosTest = async () => {
    await uploadProcessedTodos();
    console.log('Firestore test write completed');
  };
  window.getTheDataTest = async () => {
    const data = await getTheData();
    console.log('Firestore test read completed:', data);
  };
}

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
