// auth-guard.js — أضفه في كل صفحة محمية
import { initializeApp }    from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { getAuth, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';

const firebaseConfig = {
    apiKey:            "AIzaSyDGsJMISQ-CR4GVz0vw-0RtX8R8IWxKZf0",
    authDomain:        "goldalzuhrani.firebaseapp.com",
    projectId:         "goldalzuhrani",
    storageBucket:     "goldalzuhrani.firebasestorage.app",
    messagingSenderId: "198507308638",
    appId:             "1:198507308638:web:8d0a0af6fc85055bcdb6cf"
};

const app  = initializeApp(firebaseConfig);
const auth = getAuth(app);

// إخفاء الصفحة حتى يتم التحقق
document.documentElement.style.visibility = 'hidden';

onAuthStateChanged(auth, (user) => {
    if (user) {
        document.documentElement.style.visibility = 'visible';
    } else {
        window.location.replace('/login.html');
    }
});
