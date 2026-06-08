// config.js
// Environment configuration file
// In a real production environment, these values should be injected via CI/CD pipelines
// or environment variables, keeping them out of source control.

window.ENV = {
  FIREBASE_CONFIG: {
    apiKey: "AIzaSyD0wJCh1EWOw4A-Ky-jA1dixrKi_u66G88",
    authDomain: "fixoracare-123b7.firebaseapp.com",
    databaseURL: "https://fixoracare-123b7-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "fixoracare-123b7",
    storageBucket: "fixoracare-123b7.firebasestorage.app",
    messagingSenderId: "649900009396",
    appId: "1:649900009396:web:2ce078d118fc737ad2f4e1"
  },
  IS_PRODUCTION: true // Set to true to disable console logs and enable strict checks
};
