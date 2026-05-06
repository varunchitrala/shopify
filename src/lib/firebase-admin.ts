import admin from "firebase-admin";

let adminApp: admin.app.App | null = null;

export function getAdminApp() {
  if (!adminApp) {
    const serviceAccountKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

    if (!serviceAccountKey) {
      console.warn("FIREBASE_SERVICE_ACCOUNT_KEY not found. Admin features will be disabled.");
      return null;
    }

    try {
      const serviceAccount = JSON.parse(serviceAccountKey);
      adminApp = admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
      console.log("Firebase Admin initialized successfully.");
    } catch (error) {
      console.error("Failed to initialize Firebase Admin:", error);
      return null;
    }
  }
  return adminApp;
}

export function getAdminFirestore() {
  const app = getAdminApp();
  return app ? admin.firestore(app) : null;
}

export function getAdminAuth() {
  const app = getAdminApp();
  return app ? admin.auth(app) : null;
}
